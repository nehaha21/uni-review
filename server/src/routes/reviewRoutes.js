const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');
const {
  createReview,
  getReviewsForCourse,
  getAverageRating,
  getReviewsByUser,
} = require('../controllers/reviewController');

const router = express.Router();

router.post('/', authMiddleware, createReview);
router.get('/course/:courseId', getReviewsForCourse);
router.get('/course/:courseId/average', getAverageRating);
router.get('/me', authMiddleware, getReviewsByUser);
router.get('/user/:userId', getReviewsByUser);

module.exports = router;

