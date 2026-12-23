const dns = require('dns');
const mongoose = require('mongoose');
const env = require('./env');

// GitHub Codespaces mein SRV lookup fail hone se bachne ke liye Google/Cloudflare DNS
dns.setServers(['8.8.8.8', '1.1.1.1']);

const connectDB = async () => {
  try {
    await mongoose.connect(env.MONGO_URI);
    console.log('[db] MongoDB Atlas connected');
  } catch (err) {
    console.error('[db] Connection error:', err.message);
    process.exit(1);
  }
};

module.exports = connectDB;