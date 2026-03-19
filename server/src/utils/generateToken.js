const jwt = require('jsonwebtoken');

const generateToken = (userId) => {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error('Missing JWT_SECRET environment variable.');
  }

  return jwt.sign({ userId }, secret, { expiresIn: '7d' });
};

module.exports = generateToken;

