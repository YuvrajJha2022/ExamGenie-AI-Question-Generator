// utils/generateToken.js
import jwt from 'jsonwebtoken';

export default function generateToken(user) {
  const payload = { id: user._id, email: user.email, name: user.name };
  const secret = process.env.JWT_SECRET || 'secret';
  const expiresIn = process.env.JWT_EXPIRES_IN || '7d';
  return jwt.sign(payload, secret, { expiresIn });
}
