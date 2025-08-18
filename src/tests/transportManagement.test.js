import request from 'supertest';
import app from '../App'; // Corrected casing for the import

describe('Transport Management API', () => {
    it('should create a new transport entry', async () => {
        const newTransport = { vehicle: 'Sedan', driver: 'John Smith' };
        const response = await request(app).post('/api/transport').send(newTransport);
        expect(response.status).toBe(201);
        expect(response.body).toHaveProperty('vehicle', 'Sedan');
    });

    it('should retrieve all transport entries', async () => {
        const response = await request(app).get('/api/transport');
        expect(response.status).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
    });
});
