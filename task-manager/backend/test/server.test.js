const request = require('supertest');
const app = require('../src/server');

describe('Server Setup Test', () => {
  test('Server should respond to GET /', async () => {
    const response = await request(app).get('/');
    expect(response.statusCode).toBe(200);
    expect(response.body).toHaveProperty('message');
    expect(response.body.message).toBe('Task Management API');
  });

  test('Health check endpoint should work', async () => {
    const response = await request(app).get('/health');
    expect(response.statusCode).toBe(200);
    expect(response.body).toHaveProperty('status', 'healthy');
  });

  test('404 handler for undefined routes', async () => {
    const response = await request(app).get('/undefined-route');
    expect(response.statusCode).toBe(404);
    expect(response.body).toHaveProperty('success', false);
  });
});