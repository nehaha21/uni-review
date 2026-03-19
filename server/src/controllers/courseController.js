const mongoose = require('mongoose');
const Course = require('../models/Course');

exports.getAllCourses = async (req, res, next) => {
  try {
    const courses = await Course.find().sort({ code: 1 });
    res.json(courses);
  } catch (error) {
    next(error);
  }
};

exports.getCourseById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid course id.' });
    }

    const course = await Course.findById(id);

    if (!course) {
      return res.status(404).json({ message: 'Course not found.' });
    }

    res.json(course);
  } catch (error) {
    next(error);
  }
};

exports.createCourse = async (req, res, next) => {
  try {
    const { code, title, description, department, credits } = req.body;

    if (!code || !title || !department) {
      return res
        .status(400)
        .json({ message: 'Code, title, and department are required.' });
    }

    const existing = await Course.findOne({ code: code.toUpperCase() });
    if (existing) {
      return res.status(409).json({ message: 'Course code already exists.' });
    }

    const payload = {
      code: code.toUpperCase(),
      title,
      description,
      department,
      credits,
      createdBy: req.user?._id,
    };

    const course = await Course.create(payload);
    res.status(201).json(course);
  } catch (error) {
    next(error);
  }
};

