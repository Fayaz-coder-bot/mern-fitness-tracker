const request = require('supertest');
const app = require('../src/app');

const registerAndGetToken = async (prefix = 'p') => {
  const email = `${prefix}${Date.now()}${Math.random().toString(36).slice(2, 8)}@test.com`;
  const res = await request(app).post('/api/auth/register').send({
    name: 'Progress Tester',
    email,
    password: 'secret123',
    consent: true,
  });
  return res.body.data.token;
};

describe('Progress API', () => {
  let token;
  beforeEach(async () => {
    token = await registerAndGetToken();
  });

  it('creates a progress entry', async () => {
    const res = await request(app)
      .post('/api/progress')
      .set('Authorization', `Bearer ${token}`)
      .send({
        weight: 75,
        measurements: { chest: 100, waist: 82 },
        performance: { liftingWeight: 90 },
      });
    expect(res.status).toBe(201);
    expect(res.body.data.entry.weight).toBe(75);
  });

  it('rejects empty body (422)', async () => {
    const res = await request(app)
      .post('/api/progress')
      .set('Authorization', `Bearer ${token}`)
      .send({});
    expect(res.status).toBe(422);
  });

  it('lists progress sorted ascending', async () => {
    await request(app)
      .post('/api/progress')
      .set('Authorization', `Bearer ${token}`)
      .send({ weight: 78 });
    await new Promise((r) => setTimeout(r, 20));
    await request(app)
      .post('/api/progress')
      .set('Authorization', `Bearer ${token}`)
      .send({ weight: 76 });

    const res = await request(app)
      .get('/api/progress?order=asc')
      .set('Authorization', `Bearer ${token}`);

    expect(res.body.data.items.length).toBe(2);
    expect(res.body.data.items[0].weight).toBe(78);
    expect(res.body.data.items[1].weight).toBe(76);
  });

  it('updates a progress entry', async () => {
    const create = await request(app)
      .post('/api/progress')
      .set('Authorization', `Bearer ${token}`)
      .send({ weight: 75 });
    const id = create.body.data.entry._id;

    const res = await request(app)
      .put(`/api/progress/${id}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ weight: 74 });

    expect(res.status).toBe(200);
    expect(res.body.data.entry.weight).toBe(74);
  });

  it('deletes a progress entry', async () => {
    const create = await request(app)
      .post('/api/progress')
      .set('Authorization', `Bearer ${token}`)
      .send({ weight: 75 });

    const res = await request(app)
      .delete(`/api/progress/${create.body.data.entry._id}`)
      .set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(200);
  });
});