const Course = require('../models/Course');

const getAllCourses = (req, res) => {
  try {
    const courses = Course.findAll();
    res.json({
      success: true,
      data: courses,
      count: courses.length,
      message: 'Courses retrieved successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve courses'
    });
  }
};

const getCourseById = (req, res) => {
  try {
    const course = Course.findById(req.params.id);
    
    if (!course) {
      return res.status(404).json({
        success: false,
        error: 'Course not found'
      });
    }

    res.json({
      success: true,
      data: course,
      message: 'Course retrieved successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve course'
    });
  }
};

const createCourse = (req, res) => {
  try {
    const { title, instructor, price, duration, level, category } = req.body;

    if (!title || !instructor || !price) {
      return res.status(400).json({
        success: false,
        error: 'Title, instructor, and price are required fields'
      });
    }

    if (typeof price !== 'number' || price < 0) {
      return res.status(400).json({
        success: false,
        error: 'Price must be a positive number'
      });
    }

    const courseData = {
      title,
      instructor,
      price,
      duration: duration || 'Not specified',
      level: level || 'Beginner',
      category: category || 'General'
    };

    const newCourse = Course.create(courseData);

    res.status(201).json({
      success: true,
      data: newCourse,
      message: 'Course created successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to create course'
    });
  }
};

const updateCourse = (req, res) => {
  try {
    const course = Course.findById(req.params.id);
    
    if (!course) {
      return res.status(404).json({
        success: false,
        error: 'Course not found'
      });
    }

    const updatedCourse = Course.update(req.params.id, req.body);

    res.json({
      success: true,
      data: updatedCourse,
      message: 'Course updated successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to update course'
    });
  }
};

const deleteCourse = (req, res) => {
  try {
    const course = Course.findById(req.params.id);
    
    if (!course) {
      return res.status(404).json({
        success: false,
        error: 'Course not found'
      });
    }

    const deleted = Course.delete(req.params.id);

    if (deleted) {
      res.json({
        success: true,
        message: 'Course deleted successfully'
      });
    } else {
      res.status(500).json({
        success: false,
        error: 'Failed to delete course'
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to delete course'
    });
  }
};

module.exports = {
  getAllCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse
};