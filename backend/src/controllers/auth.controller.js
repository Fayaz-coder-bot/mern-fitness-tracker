const { OAuth2Client } = require('google-auth-library');
const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const { signToken } = require('../utils/token');

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const register = asyncHandler(async (req, res) => {
  const { name, email, password, consent } = req.validated.body;

  const existing = await User.findOne({ email });
  if (existing) throw new ApiError(409, 'Email already registered');

  const user = await User.create({ name, email, password, consent });
  const token = signToken(user._id);

  res
    .status(201)
    .json(new ApiResponse(201, { user, token }, 'Registered successfully'));
});

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.validated.body;

  const user = await User.findOne({ email }).select('+password');
  if (!user) throw new ApiError(401, 'Invalid email or password');

  const match = await user.comparePassword(password);
  if (!match) throw new ApiError(401, 'Invalid email or password');

  const token = signToken(user._id);
  res.json(new ApiResponse(200, { user, token }, 'Logged in successfully'));
});

const googleLogin = asyncHandler(async (req, res) => {
  const { idToken, accessToken } = req.body;

  if (!idToken && !accessToken) {
    throw new ApiError(400, 'Google token is required');
  }

  let email, name, picture;

  // 1. Agar frontend se idToken aaya hai (GoogleLogin component)
  if (idToken) {
    const ticket = await client.verifyIdToken({
      idToken,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    const payload = ticket.getPayload();
    email = payload.email;
    name = payload.name;
    picture = payload.picture;
  } 
  // 2. Agar frontend se accessToken aaya hai (useGoogleLogin custom button)
  else if (accessToken) {
    const response = await fetch(
      'https://www.googleapis.com/oauth2/v3/userinfo',
      {
        headers: { Authorization: `Bearer ${accessToken}` },
      }
    );

    if (!response.ok) {
      throw new ApiError(401, 'Invalid Google access token');
    }

    const data = await response.json();
    email = data.email;
    name = data.name;
    picture = data.picture;
  }

  if (!email) {
    throw new ApiError(400, 'Could not retrieve email from Google');
  }

  // 3. User ko DB mein dhoondein ya naya banayein
  let user = await User.findOne({ email: email.toLowerCase() });

  if (!user) {
    // Google user ke liye random secure password generate karein (min 6 chars)
    const randomPass =
      Math.random().toString(36).slice(-10) +
      Math.random().toString(36).slice(-10);

    user = await User.create({
      name: name || 'Google User',
      email: email.toLowerCase(),
      profilePic: picture || '',
      consent: true,
      password: randomPass,
    });
  } else if (!user.profilePic && picture) {
    user.profilePic = picture;
    await user.save();
  }

  // 4. Apna JWT token generate karke return karein
  const token = signToken(user._id);
  res.json(new ApiResponse(200, { user, token }, 'Logged in with Google'));
});

const me = asyncHandler(async (req, res) => {
  res.json(new ApiResponse(200, { user: req.user }, 'Current user profile'));
});

module.exports = { register, login, me, googleLogin };