import app from '../src/app.js';
import request from 'supertest';

describe('App', () => {
    it('returns its health response', async () => {
        const response = await request(app).get('/').send();

        expect(response.statusCode).toBe(200);
        expect(response.body).toEqual({ message: 'Service is running' });
    });
});
