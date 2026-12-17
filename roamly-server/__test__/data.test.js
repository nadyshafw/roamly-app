const request = require('supertest');
const { sequelize } = require('../models');
const app = require('../app');
const { hashPass } = require('../helpers/bcrypt');
const { signToken } = require('../helpers/jwt');

let access_token;
let createdTripId;

beforeAll(async () => {
    const users = [
        {
            username: "ixia",
            email: "hai@gmail.com",
            password: hashPass("12345"),
            createdAt: new Date(),
            updatedAt: new Date()
        },
        {
            username: "other",
            email: "other@gmail.com",
            password: hashPass("12345"),
            createdAt: new Date(),
            updatedAt: new Date()
        }
    ];
    const trips = [
        {
            userId: 1,
            destination: "Bali",
            title: "Trip Bali",
            days: 2,
            startDate: "2026-11-05",
            budget: 3000000,
            createdAt: new Date(),
            updatedAt: new Date()
        },
        {
            userId: 2,
            destination: "Jakarta",
            title: "Trip Jakarta",
            days: 1,
            startDate: "2026-11-10",
            budget: 1000000,
            createdAt: new Date(),
            updatedAt: new Date()
        }
    ];
    await sequelize.queryInterface.bulkInsert('Users', users, {});
    await sequelize.queryInterface.bulkInsert('Trips', trips, {});
    const activity = [
        {
            tripId: 1,
            title: "Nusa Penida",
            day: 1,
            note: "Seru dan menyenangkan",
            createdAt: new Date(),
            updatedAt: new Date()
        },
        {
            tripId: 1,
            title: "Pantai Kuta",
            day: 2,
            note: "Cantik dan indah",
            createdAt: new Date(),
            updatedAt: new Date()
        }
    ];
    await sequelize.queryInterface.bulkInsert('Activities', activity, {});
    const payload = {
        id: 1,
        email: 'hai@gmail.com'
    };
    access_token = signToken(payload);
});
afterAll(async () => {
    await sequelize.queryInterface.bulkDelete("Activities", null, { truncate: true, cascade: true, restartIdentity: true });
    await sequelize.queryInterface.bulkDelete('Trips', null, { truncate: true, cascade: true, restartIdentity: true });
    await sequelize.queryInterface.bulkDelete('Users', null, { truncate: true, cascade: true, restartIdentity: true });
});
describe('Authentication on data routes', () => {
    test('GET /trips without token should return 401', async () => {
        const response = await request(app).get('/trips');
        expect(response.status).toBe(401);
        expect(response.body).toHaveProperty('message', expect.any(String));
    });
});
describe('GET /trips', () => {
    test('should return list of trips for logged in user', async () => {
        const response = await request(app)
            .get('/trips')
            .set('Authorization', `Bearer ${access_token}`);
        expect(response.status).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
        expect(response.body.length).toBeGreaterThanOrEqual(1);
    });
});
describe('GET /trips/:id', () => {
    test('should return trip detail with activities', async () => {
        const response = await request(app)
            .get('/trips/1')
            .set('Authorization', `Bearer ${access_token}`);
        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('id', 1);
        expect(response.body).toHaveProperty('destination', 'Bali');
        expect(response.body).toHaveProperty('Activities');
        expect(Array.isArray(response.body.Activities)).toBe(true);
    });
    test('should return 404 when trip not found', async () => {
        const response = await request(app)
            .get('/trips/999')
            .set('Authorization', `Bearer ${access_token}`);
        expect(response.status).toBe(404);
        expect(response.body).toHaveProperty('message', 'Data Not Found');
    });
    test('should return 403 when accessing other user trip', async () => {
        const response = await request(app)
            .get('/trips/2')
            .set('Authorization', `Bearer ${access_token}`);
        expect(response.status).toBe(403);
        expect(response.body).toHaveProperty('message', "You Don't Have Any Access");
    });
});
describe('POST /trips', () => {
    test('should create a new trip', async () => {
        const body = {
            destination: "Yogyakarta",
            title: "Trip Yogyakarta",
            days: 3,
            startDate: "2026-12-01",
            budget: 2000000
        };
        const response = await request(app)
            .post('/trips')
            .set('Authorization', `Bearer ${access_token}`)
            .send(body);
        expect(response.status).toBe(201);
        expect(response.body).toHaveProperty('message', expect.any(String));
        expect(response.body).toHaveProperty('data');
        expect(response.body.data).toHaveProperty('destination', 'Yogyakarta');
        createdTripId = response.body.data.id;
    });
    test('should return 400 when required fields missing', async () => {
        const body = { title: "Incomplete" };
        const response = await request(app)
            .post('/trips')
            .set('Authorization', `Bearer ${access_token}`)
            .send(body);
        expect(response.status).toBe(400);
        expect(response.body).toHaveProperty('message', expect.any(String));
    });
});

describe('PUT /trips/:id', () => {
    test('should update a trip', async () => {
        const response = await request(app)
            .put('/trips/1')
            .set('Authorization', 'Bearer ' + access_token)
            .send({ destination: 'Bali Updated', budget: 3500000 });
        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('message', expect.any(String));
        expect(response.body).toHaveProperty('data');
    });
    test('should return 400 when nothing to update', async () => {
        const response = await request(app)
            .put('/trips/1')
            .set('Authorization', 'Bearer ' + access_token)
            .send({});
        expect(response.status).toBe(400);
        expect(response.body).toHaveProperty('message', 'Nothing to Update');
    });
    test('should return 404 when trip not found', async () => {
        const response = await request(app)
            .put('/trips/999')
            .set('Authorization', 'Bearer ' + access_token)
            .send({ title: 'X' });
        expect(response.status).toBe(404);
        expect(response.body).toHaveProperty('message', 'Data Not Found');
    });
    test('should return 403 when updating other user trip', async () => {
        const response = await request(app)
            .put('/trips/2')
            .set('Authorization', 'Bearer ' + access_token)
            .send({ title: 'X' });
        expect(response.status).toBe(403);
    });
});
describe('DELETE /trips/:id', () => {
    test('should delete a trip', async () => {
        const response = await request(app)
            .delete('/trips/' + createdTripId)
            .set('Authorization', 'Bearer ' + access_token);
        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('message', expect.any(String));
    });
    test('should return 404 when trip not found', async () => {
        const response = await request(app)
            .delete('/trips/999')
            .set('Authorization', 'Bearer ' + access_token);
        expect(response.status).toBe(404);
        expect(response.body).toHaveProperty('message', 'Data Not Found');
    });
    test('should return 403 when deleting other user trip', async () => {
        const response = await request(app)
            .delete('/trips/2')
            .set('Authorization', 'Bearer ' + access_token);
        expect(response.status).toBe(403);
    });
});
describe('PUT /trips/:tripId/activities/:activityId', () => {
    test('should update an activity', async () => {
        const response = await request(app)
            .put('/trips/1/activities/1')
            .set('Authorization', 'Bearer ' + access_token)
            .send({ title: 'Nusa Penida Updated', day: 1, note: 'Updated note' });
        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('message', expect.any(String));
        expect(response.body).toHaveProperty('data');
    });
    test('should return 400 when nothing to update', async () => {
        const response = await request(app)
            .put('/trips/1/activities/1')
            .set('Authorization', 'Bearer ' + access_token)
            .send({});
        expect(response.status).toBe(400);
        expect(response.body).toHaveProperty('message', 'Nothing to Update');
    });
    test('should return 404 when activity not found', async () => {
        const response = await request(app)
            .put('/trips/1/activities/999')
            .set('Authorization', 'Bearer ' + access_token)
            .send({ title: 'X' });
        expect(response.status).toBe(404);
        expect(response.body).toHaveProperty('message', 'Data Not Found');
    });
    test('should return 404 when trip not found', async () => {
        const response = await request(app)
            .put('/trips/999/activities/1')
            .set('Authorization', 'Bearer ' + access_token)
            .send({ title: 'X' });
        expect(response.status).toBe(404);
    });
    test('should return 403 when updating activity of other user trip', async () => {
        const response = await request(app)
            .put('/trips/2/activities/1')
            .set('Authorization', 'Bearer ' + access_token)
            .send({ title: 'X' });
        expect(response.status).toBe(403);
    });
});
describe('DELETE /trips/:tripId/activities/:activityId', () => {
    test('should delete an activity', async () => {
        const response = await request(app)
            .delete('/trips/1/activities/2')
            .set('Authorization', 'Bearer ' + access_token);
        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('message', expect.any(String));
    });
    test('should return 404 when activity not found', async () => {
        const response = await request(app)
            .delete('/trips/1/activities/999')
            .set('Authorization', 'Bearer ' + access_token);
        expect(response.status).toBe(404);
        expect(response.body).toHaveProperty('message', 'Data Not Found');
    });
    test('should return 403 when deleting activity of other user trip', async () => {
        const response = await request(app)
            .delete('/trips/2/activities/1')
            .set('Authorization', 'Bearer ' + access_token);
        expect(response.status).toBe(403);
    });
});
describe('POST /trips/:tripId/generate', () => {
    test('should return 404 when trip not found', async () => {
        const response = await request(app)
            .post('/trips/999/generate')
            .set('Authorization', 'Bearer ' + access_token)
            .send({ style: 'santai' });
        expect(response.status).toBe(404);
        expect(response.body).toHaveProperty('message', 'Data Not Found');
    });
    test('should return 403 when generating for other user trip', async () => {
        const response = await request(app)
            .post('/trips/2/generate')
            .set('Authorization', 'Bearer ' + access_token)
            .send({ style: 'santai' });
        expect(response.status).toBe(403);
    });
});
describe('GET /trips/:id/weather', () => {
    test('should return 404 when trip not found', async () => {
        const response = await request(app)
            .get('/trips/999/weather')
            .set('Authorization', 'Bearer ' + access_token);
        expect(response.status).toBe(404);
        expect(response.body).toHaveProperty('message', 'Data Not Found');
    });
    test('should return 403 when accessing other user trip', async () => {
        const response = await request(app)
            .get('/trips/2/weather')
            .set('Authorization', 'Bearer ' + access_token);
        expect(response.status).toBe(403);
    });
});
describe('GET /trips/:id/photo', () => {
    test('should return 404 when trip not found', async () => {
        const response = await request(app)
            .get('/trips/999/photo')
            .set('Authorization', 'Bearer ' + access_token);
        expect(response.status).toBe(404);
        expect(response.body).toHaveProperty('message', 'Data Not Found');
    });
    test('should return 403 when accessing other user trip', async () => {
        const response = await request(app)
            .get('/trips/2/photo')
            .set('Authorization', 'Bearer ' + access_token);
        expect(response.status).toBe(403);
    });
});