import request from 'supertest';
import app from '../App'; // Corrected casing for the import

describe('Reservations Management API', () => {
    it('should create a new reservation entry', async () => {
        const newReservation = { customerName: 'John Doe', tripId: 12345, status: 'Confirmed' };
        const response = await request(app).post('/api/reservations').send(newReservation);
        expect(response.status).toBe(201);
        expect(response.body).toHaveProperty('customerName', 'John Doe');
    });

    it('should retrieve all reservation entries', async () => {
        const response = await request(app).get('/api/reservations');
        expect(response.status).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
    });
});
