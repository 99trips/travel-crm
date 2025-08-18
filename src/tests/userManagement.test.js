import request from 'supertest';
import app from '../App'; // Corrected casing for the import

describe('User Management API', () => {
    it('should create a new user', async () => {
        const newUser = { name: 'Jane Doe', role: 'Advisor' };
        const response = await request(app).post('/api/users').send(newUser);
        expect(response.status).toBe(201);
        expect(response.body).toHaveProperty('name', 'Jane Doe');
    });

    it('should retrieve all users', async () => {
        const response = await request(app).get('/api/users');
        expect(response.status).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
    });
});
import request from 'supertest';
import app from '../App'; // Corrected casing for the import

describe('User Management API', () => {
    it('should create a new user', async () => {
        const newUser = { name: 'Jane Doe', role: 'Advisor' };
        const response = await request(app).post('/api/users').send(newUser);
        expect(response.status).toBe(201);
        expect(response.body).toHaveProperty('name', 'Jane Doe');
    });

    it('should retrieve all users', async () => {
        const response = await request(app).get('/api/users');
        expect(response.status).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
    });
});
