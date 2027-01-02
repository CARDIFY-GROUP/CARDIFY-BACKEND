import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import authModel from '../models/authModel.js';

const PASSWORD_SALT_ROUNDS = 10;
const ACCESS_TOKEN_EXPIRES_IN =
  process.env.JWT_ACCESS_TOKEN_EXPIRES_IN || '7d';
const normalizeEmail = (email) =>
  typeof email === 'string' ? email.trim().toLowerCase() : '';
const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const createAccessToken = (user) => {
  if (!process.env.JWT_SECRET) {
    const error = new Error('JWT_SECRET is not configured');
    error.statusCode = 500;
    throw error;
  }

  return jwt.sign(
    {
      userId: user.id,
      email: user.email,
      role: user.role,
    },
    process.env.JWT_SECRET,
    { expiresIn: ACCESS_TOKEN_EXPIRES_IN }
  );
};

const authService = {
  async register({ name, email, password }) {
    const normalizedEmail = normalizeEmail(email);
    if (!normalizedEmail || typeof password !== 'string' || !password) {
      const error = new Error('Email and password are required');
      error.statusCode = 400;
      throw error;
    }
    if (!isValidEmail(normalizedEmail)) {
      const error = new Error('A valid email address is required');
      error.statusCode = 400;
      throw error;
    }
    if (password.length < 6) {
      const error = new Error('Password must be at least 6 characters');
      error.statusCode = 400;
      throw error;
    }

    const existing = await authModel.findByEmail(normalizedEmail);
    if (existing) {
      const error = new Error('Email is already registered');
      error.statusCode = 409;
      throw error;
    }

    const passwordHash = await bcrypt.hash(password, PASSWORD_SALT_ROUNDS);
    const createdUser = await authModel.create({
      name,
      email: normalizedEmail,
      password: passwordHash,
    });
    return {
      user: {
        id: createdUser.id,
        name: createdUser.name,
        email: createdUser.email,
        role: createdUser.role || 'user',
      },
      accessToken: createAccessToken(createdUser),
    };
  },

  async login({ email, password }) {
    const normalizedEmail = normalizeEmail(email);
    if (!normalizedEmail || typeof password !== 'string' || !password) {
      const error = new Error('Email and password are required');
      error.statusCode = 400;
      throw error;
    }
    if (!isValidEmail(normalizedEmail)) {
      const error = new Error('A valid email address is required');
      error.statusCode = 400;
      throw error;
    }

    const user = await authModel.findByEmail(normalizedEmail);
    const passwordMatches =
      user && (await bcrypt.compare(password, user.password));

    if (!passwordMatches) {
      const error = new Error('Invalid email or password');
      error.statusCode = 401;
      throw error;
    }

    return {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role || 'user',
      },
      accessToken: createAccessToken(user),
    };
  },

  async logout() {
    return { message: 'Logged out successfully' };
  },
};

export default authService;