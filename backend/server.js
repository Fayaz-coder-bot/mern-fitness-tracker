const app = require('./src/app');
const connectDB = require('./src/config/db');
const env = require('./src/config/env');

if (!process.env.VERCEL) {
  const start = async () => {
    await connectDB();
    const server = app.listen(env.PORT, () => {
      console.log(`[server] Running in ${env.NODE_ENV} mode on port ${env.PORT}`);
    });

    process.on('unhandledRejection', (err) => {
      console.error('[server] Unhandled rejection:', err);
      server.close(() => process.exit(1));
    });
  };

  start();
}

module.exports = app;