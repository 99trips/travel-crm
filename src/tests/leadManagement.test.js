performanceimport request from 'supertest';
import app from '../App'; // Corrected casing for the import

describe('Lead Management API', () => {
    it('should create a new lead', async () => {
        const newLead = { name: 'John Doe', source: 'Google', status: 'New' };
        const response = await request(app).post('/api/leads').send(newLead);
        expect(response.status).toBe(201);
        expect(response.body).toHaveProperty('name', 'John Doe');
    });

    it('should retrieve all leads', async () => {
        const response = await request(app).get('/api/leads');
        expect(response.status).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
    });
});
