const request = require('supertest');
const app = require('../src/app');

const registerAndGetToken = async (prefix = 'n') => {
  const email = `${prefix}${Date.now()}${Math.random().toString(36).slice(2, 8)}@test.com`;
  const res = await request(app).post('/api/auth/register').send({
    name: 'Nutrition Tester',
    email,
    password: 'secret123',
    consent: true,
  });
  return res.body.data.token;
};

describe('Nutrition API', () => {
  let token;
  beforeEach(async () => {
    token = await registerAndGetToken();
  });

  it('creates entry with auto-calculated totalCalories', async () => {
    const res = await request(app)
      .post('/api/nutrition')
      .set('Authorization', `Bearer ${token}`)
      .send({
        mealType: 'breakfast',
        foodItems: [
          { name: 'Oats', quantity: 1, calories: 150 },
          { name: 'Banana', quantity: 2, calories: 90 },
        ],
      });
    expect(res.status).toBe(201);
    // 150*1 + 90*2 = 330
    expect(res.body.data.entry.totalCalories).toBe(330);
  });

  it('recalculates totalCalories on update', async () => {
    const create = await request(app)
      .post('/api/nutrition')
      .set('Authorization', `Bearer ${token}`)
      .send({
        mealType: 'lunch',
        foodItems: [{ name: 'Rice', quantity: 1, calories: 200 }],
      });
    const id = create.body.data.entry._id;

    const res = await request(app)
      .put(`/api/nutrition/${id}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ foodItems: [{ name: 'Rice', quantity: 2, calories: 200 }] });

    expect(res.status).toBe(200);
    expect(res.body.data.entry.totalCalories).toBe(400);
  });

  it('filters by mealType', async () => {
    await request(app)
      .post('/api/nutrition')
      .set('Authorization', `Bearer ${token}`)
      .send({
        mealType: 'breakfast',
        foodItems: [{ name: 'Egg' }],
      });
    await request(app)
      .post('/api/nutrition')
      .set('Authorization', `Bearer ${token}`)
      .send({
        mealType: 'lunch',
        foodItems: [{ name: 'Rice' }],
      });

    const res = await request(app)
      .get('/api/nutrition?mealType=breakfast')
      .set('Authorization', `Bearer ${token}`);

    expect(res.body.data.items.length).toBe(1);
    expect(res.body.data.items[0].mealType).toBe('breakfast');
  });

  it('deletes a nutrition entry', async () => {
    const create = await request(app)
      .post('/api/nutrition')
      .set('Authorization', `Bearer ${token}`)
      .send({ mealType: 'lunch', foodItems: [{ name: 'X' }] });

    const res = await request(app)
      .delete(`/api/nutrition/${create.body.data.entry._id}`)
      .set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(200);
  });

  it('rejects invalid mealType (422)', async () => {
    const res = await request(app)
      .post('/api/nutrition')
      .set('Authorization', `Bearer ${token}`)
      .send({ mealType: 'brunch', foodItems: [{ name: 'X' }] });
    expect(res.status).toBe(422);
  });
});