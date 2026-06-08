// import request from 'supertest';
// import app from './app';
const request = require('supertest');
const { app } = require('./index');

describe('GET /', () => {
    it('should return a welcome message', async () => {
        const res = await request(app).get('/');
        expect(res.statusCode).toBe(200);
        expect(res.text).toBe('Hello world, welcome to your application');
    });
});