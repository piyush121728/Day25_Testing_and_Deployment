// Global test setup
process.env.NODE_ENV = 'test';

// Increase timeout for all tests
const chai = require('chai');
const chaiHttp = require('chai-http');

chai.use(chaiHttp);

// Global test setup
process.env.NODE_ENV = 'test';

console.log('Test environment setup complete - NODE_ENV:', process.env.NODE_ENV);