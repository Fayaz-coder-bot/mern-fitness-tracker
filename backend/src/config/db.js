const mongoose = require('mongoose');
const env = require('./env');

let cached = global.mongoose;
if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

const connectDB = async () => {
  if (cached.conn && mongoose.connection.readyState === 1) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(env.MONGO_URI, {
        bufferCommands: false,
        serverSelectionTimeoutMS: 15000,
        maxPoolSize: 10,
      })
      .then((m) => {
        console.log('[db] MongoDB connected');
        return m;
      })
      .catch((err) => {
        cached.promise = null;
        cached.conn = null;
        console.error('[db] Connection error:', err.message);
        throw err;
      });
  }

  cached.conn = await cached.promise;
  return cached.conn;
};

module.exports = connectDB;