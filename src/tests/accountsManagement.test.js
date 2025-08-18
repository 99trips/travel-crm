import request from 'supertest';
import app from '../App'; // Corrected casing for the import

describe('Accounts Management API', () => {
    it('should create a new payment entry', async () => {
        const newPayment = { amount: 5000, status: 'Pending' };
        const response = await request(app).post('/api/payments').send(newPayment);
        expect(response.status).toBe(201);
        expect(response.body).toHaveProperty('amount', 5000);
    });

    it('should retrieve all payment entries', async () => {
        const response = await request(app).get('/api/payments');
        expect(response.status).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
    });
});
