const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');
const { signAndSetCookie } = require('../middleware/auth');

const signup = asyncHandler(async (req, res, next) => {
  const { name, email, password } = req.body;

  const existing = await User.findOne({ email });
  if (existing) {
    return next(new AppError('An account with this email already exists.', 409));
  }

  const user = await User.create({ name, email, password });
  const token = signAndSetCookie(res, user);

  res.status(201).json({
    status: 'success',
    token,
    data: { user: user.toSafeObject() },
  });
});

const login = asyncHandler(async (req, res, next) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.comparePassword(password))) {
    return next(new AppError('Incorrect email or password.', 401));
  }

  user.lastLoginAt = new Date();
  await user.save({ validateBeforeSave: false });

  const token = signAndSetCookie(res, user);

  res.status(200).json({
    status: 'success',
    token,
    data: { user: user.toSafeObject() },
  });
});

const logout = asyncHandler(async (req, res) => {
  res.cookie('token', 'loggedout', { expires: new Date(Date.now() + 1000), httpOnly: true });
  res.status(200).json({ status: 'success', message: 'Logged out successfully.' });
});

const getMe = asyncHandler(async (req, res) => {
  res.status(200).json({ status: 'success', data: { user: req.user.toSafeObject() } });
});

module.exports = { signup, login, logout, getMe };
