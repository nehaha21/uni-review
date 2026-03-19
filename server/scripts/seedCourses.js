require('dotenv').config();

const Course = require('../src/models/Course');
const connectDB = require('../src/config/db');

const courses = [
  {
    code: 'CS101',
    title: 'Introduction to Computer Science',
    description: 'Foundational concepts in computer science and programming.',
    department: 'Computer Science',
    credits: 4,
  },
  {
    code: 'MATH241',
    title: 'Calculus III',
    description: 'Multivariable calculus with vector analysis applications.',
    department: 'Mathematics',
    credits: 3,
  },
  {
    code: 'ENG210',
    title: 'Technical Writing',
    description:
      'Develop professional writing skills for engineering disciplines.',
    department: 'English',
    credits: 3,
  },
  {
    code: 'BIO150',
    title: 'Molecular Biology',
    description:
      'DNA replication, transcription, and translation with lab applications.',
    department: 'Biology',
    credits: 4,
  },
  {
    code: 'HIST330',
    title: 'Modern World History',
    description: 'Global political movements from 1850 to present day.',
    department: 'History',
    credits: 3,
  },
  {
    code: 'BUS220',
    title: 'Principles of Marketing',
    description: 'Consumer behavior, branding, and campaign strategy basics.',
    department: 'Business',
    credits: 3,
  },
];

const seedCourses = async () => {
  try {
    await connectDB();
    await Course.deleteMany({});
    await Course.insertMany(courses);
    console.log(`Seeded ${courses.length} courses.`);
    process.exit(0);
  } catch (error) {
    console.error('Failed to seed courses:', error);
    process.exit(1);
  }
};

seedCourses();

