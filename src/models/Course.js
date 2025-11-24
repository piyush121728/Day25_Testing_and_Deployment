class Course {
  constructor() {
    this.courses = [
      { 
        id: 1, 
        title: 'Node.js Fundamentals', 
        instructor: 'John Doe', 
        price: 49.99,
        duration: '8 hours',
        level: 'Beginner',
        category: 'Backend Development'
      },
      { 
        id: 2, 
        title: 'React Masterclass', 
        instructor: 'Jane Smith', 
        price: 59.99,
        duration: '12 hours',
        level: 'Intermediate',
        category: 'Frontend Development'
      }
    ];
    this.nextId = 3;
  }

  findAll() {
    return this.courses;
  }

  findById(id) {
    return this.courses.find(course => course.id === parseInt(id));
  }

  create(courseData) {
    const newCourse = {
      id: this.nextId++,
      ...courseData
    };
    this.courses.push(newCourse);
    return newCourse;
  }

  update(id, courseData) {
    const courseIndex = this.courses.findIndex(course => course.id === parseInt(id));
    if (courseIndex === -1) return null;

    this.courses[courseIndex] = {
      ...this.courses[courseIndex],
      ...courseData
    };

    return this.courses[courseIndex];
  }

  delete(id) {
    const courseIndex = this.courses.findIndex(course => course.id === parseInt(id));
    if (courseIndex === -1) return false;

    this.courses.splice(courseIndex, 1);
    return true;
  }
}

module.exports = new Course();