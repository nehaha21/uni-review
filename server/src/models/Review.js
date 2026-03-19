const mongoose = require('mongoose');
const Course = require('./Course');

const reviewSchema = new mongoose.Schema(
  {
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },
    comment: {
      type: String,
      required: true,
      trim: true,
      maxlength: 1000,
    },
  },
  { timestamps: true }
);

reviewSchema.index({ course: 1, user: 1 }, { unique: true });

reviewSchema.statics.updateCourseStats = async function updateCourseStats(
  courseId
) {
  const stats = await this.aggregate([
    { $match: { course: new mongoose.Types.ObjectId(courseId) } },
    {
      $group: {
        _id: '$course',
        averageRating: { $avg: '$rating' },
        reviewCount: { $sum: 1 },
      },
    },
  ]);

  const payload = stats[0]
    ? {
        averageRating: Number(stats[0].averageRating.toFixed(1)),
        reviewCount: stats[0].reviewCount,
      }
    : {
        averageRating: 0,
        reviewCount: 0,
      };

  await Course.findByIdAndUpdate(courseId, payload, { new: true });

  return payload;
};

reviewSchema.post('save', async function handleSave() {
  await this.constructor.updateCourseStats(this.course);
});

reviewSchema.post('remove', async function handleRemove() {
  await this.constructor.updateCourseStats(this.course);
});

module.exports = mongoose.model('Review', reviewSchema);

