// Seeds the DB with a demo user + workouts + nutrition + progress
// Usage: npm run seed
const mongoose = require('mongoose');
const env = require('../config/env');
const User = require('../models/User');
const Workout = require('../models/Workout');
const Nutrition = require('../models/Nutrition');
const Progress = require('../models/Progress');
const {
  demoUser,
  demoWorkouts,
  demoNutrition,
  demoProgress,
} = require('./demoData');

const daysAgo = (n) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d;
};

const run = async () => {
  await mongoose.connect(env.MONGO_URI);
  console.log('[seed] Connected to MongoDB');

  const existing = await User.findOne({ email: demoUser.email });
  if (existing) {
    console.log('[seed] Demo user exists — cleaning old data...');
    await Promise.all([
      Workout.deleteMany({ user: existing._id }),
      Nutrition.deleteMany({ user: existing._id }),
      Progress.deleteMany({ user: existing._id }),
    ]);
    await User.deleteOne({ _id: existing._id });
  }

  const user = await User.create(demoUser);
  console.log(`[seed] User created: ${user.email} / ${demoUser.password}`);

  const workouts = await Workout.insertMany(
    demoWorkouts.map(({ dateOffsetDays, ...w }) => ({
      ...w,
      user: user._id,
      date: daysAgo(dateOffsetDays),
    }))
  );
  console.log(`[seed] ${workouts.length} workouts inserted`);

  const nutrition = await Nutrition.insertMany(
    demoNutrition.map(({ dateOffsetDays, ...n }) => ({
      ...n,
      user: user._id,
      date: daysAgo(dateOffsetDays),
    }))
  );
  console.log(`[seed] ${nutrition.length} nutrition entries inserted`);

  const progress = await Progress.insertMany(
    demoProgress.map(({ dateOffsetDays, ...p }) => ({
      ...p,
      user: user._id,
      date: daysAgo(dateOffsetDays),
    }))
  );
  console.log(`[seed] ${progress.length} progress records inserted`);

  console.log('\n✅ Seed complete!');
  console.log('   Login with:');
  console.log(`   Email:    ${demoUser.email}`);
  console.log(`   Password: ${demoUser.password}`);

  await mongoose.disconnect();
  process.exit(0);
};

run().catch((err) => {
  console.error('[seed] Error:', err);
  process.exit(1);
});