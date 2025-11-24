class User {
  constructor() {
    this.users = [
      { 
        id: 1, 
        name: 'Alice Johnson', 
        email: 'alice@example.com', 
        role: 'student'
      },
      { 
        id: 2, 
        name: 'Bob Smith', 
        email: 'bob@example.com', 
        role: 'instructor'
      }
    ];
    this.nextId = 3;
  }

  findAll() {
    return this.users;
  }

  findById(id) {
    return this.users.find(user => user.id === parseInt(id));
  }

  findByEmail(email) {
    return this.users.find(user => user.email === email);
  }

  create(userData) {
    const newUser = {
      id: this.nextId++,
      ...userData
    };
    this.users.push(newUser);
    return newUser;
  }

  update(id, userData) {
    const userIndex = this.users.findIndex(user => user.id === parseInt(id));
    if (userIndex === -1) return null;

    this.users[userIndex] = {
      ...this.users[userIndex],
      ...userData
    };

    return this.users[userIndex];
  }

  delete(id) {
    const userIndex = this.users.findIndex(user => user.id === parseInt(id));
    if (userIndex === -1) return false;

    this.users.splice(userIndex, 1);
    return true;
  }
}

module.exports = new User();