const request = require('supertest');
const app = require('../src/app');

const registerAndGetToken = async (prefix = 'w') => {
  const email = `${prefix}${Date.now()}${Math.random().toString(36).slice(2, 8)}@test.com`;
  const res = await request(app).post('/api/auth/register').send({
    name: 'Workout Tester',
    email,
    password: 'secret123',
    consent: true,
  });
  return res.body.data.token;
};

describe('Workout API', () => {
  let token;
  beforeEach(async () => {
    token = await registerAndGetToken();
  });

  it('creates a workout', async () => {
    const res = await request(app)
      .post('/api/workouts')
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: 'Push Day',
        category: 'strength',
        exercises: [{ name: 'Bench Press', sets: 3, reps: 10, weight: 50 }],
        tags: ['chest'],
      });
    expect(res.status).toBe(201);
    expect(res.body.data.workout.title).toBe('Push Day');
    expect(res.body.data.workout.exercises.length).toBe(1);
  });

  it('lists workouts with pagination', async () => {
    await request(app)
      .post('/api/workouts')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'W1' });
    await request(app)
      .post('/api/workouts')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'W2' });

    const res = await request(app)
      .get('/api/workouts?page=1&limit=10')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.data.items.length).toBe(2);
    expect(res.body.data.pagination.total).toBe(2);
  });

  it('filters by category', async () => {
    await request(app)
      .post('/api/workouts')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'S', category: 'strength' });
    await request(app)
      .post('/api/workouts')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'C', category: 'cardio' });

    const res = await request(app)
      .get('/api/workouts?category=strength')
      .set('Authorization', `Bearer ${token}`);

    expect(res.body.data.items.length).toBe(1);
    expect(res.body.data.items[0].category).toBe('strength');
  });

  it('updates a workout', async () => {
    const create = await request(app)
      .post('/api/workouts')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'Old' });
    const id = create.body.data.workout._id;

    const res = await request(app)
      .put(`/api/workouts/${id}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'New' });

    expect(res.status).toBe(200);
    expect(res.body.data.workout.title).toBe('New');
  });

  it('deletes a workout', async () => {
    const create = await request(app)
      .post('/api/workouts')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'Delete Me' });
    const id = create.body.data.workout._id;

    const res = await request(app)
      .delete(`/api/workouts/${id}`)
      .set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(200);
  });

  it('rejects without token (401)', async () => {
    const res = await request(app).get('/api/workouts');
    expect(res.status).toBe(401);
  });

  it("blocks access to another user's workout (404)", async () => {
    const create = await request(app)
      .post('/api/workouts')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'Mine' });
    const id = create.body.data.workout._id;

    const otherToken = await registerAndGetToken('x');
    const res = await request(app)
      .get(`/api/workouts/${id}`)
      .set('Authorization', `Bearer ${otherToken}`);
    expect(res.status).toBe(404);
  });
});