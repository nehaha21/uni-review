const mongoose = require('mongoose');
const Course = require('../models/Course');
const Review = require('../models/Review');

exports.createReview = async (req, res, next) => {
  try {
    const { courseId, rating, comment } = req.body;

    if (!courseId || !rating || !comment) {
      return res
        .status(400)
        .json({ message: 'Course, rating, and comment are required.' });
    }

    if (!mongoose.Types.ObjectId.isValid(courseId)) {
      return res.status(400).json({ message: 'Invalid course id.' });
    }

    const course = await Course.findById(courseId);

    if (!course) {
      return res.status(404).json({ message: 'Course not found.' });
    }

    const existing = await Review.findOne({
      course: courseId,
      user: req.user._id,
    });

    if (existing) {
      return res
        .status(409)
        .json({ message: 'You have already reviewed this course.' });
    }

    const review = await Review.create({
      course: courseId,
      user: req.user._id,
      rating,
      comment,
    });

    await Review.updateCourseStats(courseId);

    res.status(201).json(review);
  } catch (error) {
    next(error);
  }
};

exports.getReviewsForCourse = async (req, res, next) => {
  try {
    const { courseId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(courseId)) {
      return res.status(400).json({ message: 'Invalid course id.' });
    }

    const reviews = await Review.find({ course: courseId })
      .populate('user', 'name')
      .sort({ createdAt: -1 });

    res.json(reviews);
  } catch (error) {
    next(error);
  }
};

exports.getAverageRating = async (req, res, next) => {
  try {
    const { courseId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(courseId)) {
      return res.status(400).json({ message: 'Invalid course id.' });
    }

    const [result] = await Review.aggregate([
      { $match: { course: new mongoose.Types.ObjectId(courseId) } },
      {
        $group: {
          _id: '$course',
          averageRating: { $avg: '$rating' },
          reviewCount: { $sum: 1 },
        },
      },
    ]);

    res.json({
      courseId,
      averageRating: result ? Number(result.averageRating.toFixed(1)) : 0,
      reviewCount: result ? result.reviewCount : 0,
    });
  } catch (error) {
    next(error);
  }
};

exports.getReviewsByUser = async (req, res, next) => {
  try {
    const userId = req.user?._id || req.params.userId;
    const { userId: paramUserId } = req.params;

    const targetId = paramUserId || userId;

    if (!mongoose.Types.ObjectId.isValid(targetId)) {
      return res.status(400).json({ message: 'Invalid user id.' });
    }

    const reviews = await Review.find({ user: targetId })
      .populate('course', 'title code department credits averageRating')
      .populate('user', 'name')
      .sort({ createdAt: -1 });

    res.json(reviews);
  } catch (error) {
    next(error);
  }
};

