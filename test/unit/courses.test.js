const chai = require('chai');
const expect = chai.expect;
const request = require('supertest');
const app = require('../../src/app');

describe(' Courses API - Unit Tests', () => {
  let testCourseId;

  describe('GET /api/courses', () => {
    it('should return all courses with success response', async () => {
      const res = await request(app)
        .get('/api/courses')
        .expect(200);

      expect(res.body).to.have.property('success', true);
      expect(res.body).to.have.property('data').that.is.an('array');
      expect(res.body).to.have.property('count').that.is.a('number');
      expect(res.body).to.have.property('message', 'Courses retrieved successfully');
    });
  });

  describe('GET /api/courses/:id', () => {
    it('should return a specific course when valid ID is provided', async () => {
      const res = await request(app)
        .get('/api/courses/1')
        .expect(200);

      expect(res.body).to.have.property('success', true);
      expect(res.body.data).to.have.property('id', 1);
      expect(res.body.data).to.have.property('title');
      expect(res.body).to.have.property('message', 'Course retrieved successfully');
    });

    it('should return 404 error when course ID does not exist', async () => {
      const res = await request(app)
        .get('/api/courses/9999')
        .expect(404);

      expect(res.body).to.have.property('success', false);
      expect(res.body).to.have.property('error', 'Course not found');
    });
  });

  describe('POST /api/courses', () => {
    it('should create a new course with valid data', async () => {
      const newCourse = {
        title: 'JavaScript Advanced Concepts',
        instructor: 'Sarah Wilson',
        price: 79.99,
        duration: '10 hours',
        level: 'Advanced',
        category: 'Programming'
      };

      const res = await request(app)
        .post('/api/courses')
        .send(newCourse)
        .expect(201);

      expect(res.body).to.have.property('success', true);
      expect(res.body.data).to.have.property('id');
      expect(res.body.data.title).to.equal(newCourse.title);
      testCourseId = res.body.data.id;
    });

    it('should return 400 error when required fields are missing', async () => {
      const invalidCourse = {
        title: 'Incomplete Course'
      };

      const res = await request(app)
        .post('/api/courses')
        .send(invalidCourse)
        .expect(400);

      expect(res.body).to.have.property('success', false);
    });
  });

  describe('PUT /api/courses/:id', () => {
    it('should update an existing course with valid data', async () => {
      const updateData = {
        title: 'Updated Course Title',
        price: 89.99
      };

      const res = await request(app)
        .put(`/api/courses/${testCourseId}`)
        .send(updateData)
        .expect(200);

      expect(res.body).to.have.property('success', true);
      expect(res.body.data.title).to.equal(updateData.title);
    });
  });

  describe('DELETE /api/courses/:id', () => {
    it('should delete an existing course', async () => {
      const res = await request(app)
        .delete(`/api/courses/${testCourseId}`)
        .expect(200);

      expect(res.body).to.have.property('success', true);
    });
  });
});