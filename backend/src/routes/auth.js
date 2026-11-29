import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import auth from '../middleware/auth.js';

const router = Router();

// Generate JWT token
const tokenFor = (user) =>
  jwt.sign(
    { sub: user._id },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );

// Return public user details
const publicUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  currency: user.currency
});

// REGISTER
router.post('/register', async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    // Validate registration details
    if (
      !name?.trim() ||
      !/^\S+@\S+\.\S+$/.test(email || '') ||
      typeof password !== 'string' ||
      password.length < 8
    ) {
      return res.status(400).json({
        message: 'Enter a name, valid email and password of at least 8 characters'
      });
    }

    // Check whether email already exists
    const existingUser = await User.findOne({
      email: email.trim().toLowerCase()
    });

    if (existingUser) {
      return res.status(409).json({
        message: 'An account with this email already exists'
      });
    }

    // Create new user
    const user = await User.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password: await bcrypt.hash(password, 12)
    });

    return res.status(201).json({
      token: tokenFor(user),
      user: publicUser(user)
    });

  } catch (error) {
    next(error);
  }
});

// LOGIN
router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({
      email: (email || '').trim().toLowerCase()
    }).select('+password');

    if (
      !user ||
      !await bcrypt.compare(password || '', user.password)
    ) {
      return res.status(401).json({
        message: 'Invalid email or password'
      });
    }

    return res.json({
      token: tokenFor(user),
      user: publicUser(user)
    });

  } catch (error) {
    next(error);
  }
});

// GET CURRENT USER
router.get('/me', auth, (req, res) => {
  res.json({
    user: publicUser(req.user)
  });
});

// UPDATE PROFILE
router.patch('/me', auth, async (req, res, next) => {
  try {
    const name = String(req.body.name || '').trim();

    if (name.length < 2) {
      return res.status(400).json({
        message: 'Name must contain at least 2 characters'
      });
    }

    req.user.name = name;

    if (['INR', 'USD', 'EUR', 'GBP'].includes(req.body.currency)) {
      req.user.currency = req.body.currency;
    }

    await req.user.save();

    return res.json({
      user: publicUser(req.user)
    });

  } catch (error) {
    next(error);
  }
});

export default router;