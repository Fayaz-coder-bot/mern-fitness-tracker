const mongoose = require('mongoose');

const TEST_URI =
  process.env.MONGO_URI_TEST ||
  'mongodb://127.0.0.1:27017/fitness_tracker_test';

beforeAll(async () => {
  await mongoose.connect(TEST_URI);
});

afterAll(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.disconnect();
});

afterEach(async () => {
  const collections = mongoose.connection.collections;
  for (const key in collections) {
    await collections[key].deleteMany({});
  }
});