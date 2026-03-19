const express = require('express');
const {
  getAllCourses,
  getCourseById,
  createCourse,
} = require('../controllers/courseController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', getAllCourses);
router.get('/:id', getCourseById);
router.post('/', authMiddleware, createCourse);

module.exports = router;

