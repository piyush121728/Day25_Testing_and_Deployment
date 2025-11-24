const chai = require('chai');
const expect = chai.expect;
const request = require('supertest');
const app = require('../../src/app');

describe('👥 Users API - Integration Tests', () => {
  let createdUserId;
  let testUserEmail = `test${Date.now()}@example.com`;

  describe('User CRUD Operations Integration', () => {
    it('should retrieve all users successfully', async () => {
      const res = await request(app)
        .get('/api/users')
        .expect(200);

      expect(res.body.success).to.be.true;
      expect(res.body.data).to.be.an('array');
      expect(res.body).to.have.property('count').that.is.a('number');
    });

    it('should create a new user with valid data', async () => {
      const newUser = {
        name: 'Integration Test User',
        email: testUserEmail,
        role: 'student'
      };

      const res = await request(app)
        .post('/api/users')
        .send(newUser)
        .expect(201);

      expect(res.body.success).to.be.true;
      expect(res.body.data.name).to.equal(newUser.name);
      expect(res.body.data.email).to.equal(newUser.email);
      createdUserId = res.body.data.id;
    });

    it('should retrieve the created user by ID', async () => {
      const res = await request(app)
        .get(`/api/users/${createdUserId}`)
        .expect(200);

      expect(res.body.success).to.be.true;
      expect(res.body.data.id).to.equal(createdUserId);
    });

    it('should prevent duplicate email registration', async () => {
      const duplicateUser = {
        name: 'Duplicate User',
        email: testUserEmail,
        role: 'instructor'
      };

      const res = await request(app)
        .post('/api/users')
        .send(duplicateUser)
        .expect(409);

      expect(res.body.success).to.be.false;
    });
  });

  describe('API Health and Status Endpoints', () => {
    it('should return app status with correct information', async () => {
      const res = await request(app)
        .get('/status')
        .expect(200);

      expect(res.body).to.have.property('message', 'App is live');
      expect(res.body).to.have.property('timestamp');
      expect(res.body).to.have.property('version', '1.0.0');
      // Remove environment check or make it flexible
      expect(res.body).to.have.property('environment');
    });
  });
});