import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { User } from '../models/User.js';
import { Enrollment } from '../models/Enrollment.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

/**
 * Extract bearer token from Authorization header.
 */
const extractBearerToken = (req) => {
  const authHeader = req.headers.authorization || '';
  if (authHeader.startsWith('Bearer ')) {
    return authHeader.slice(7).trim();
  }
  return null;
};

/**
 * Require a valid JWT and attach req.user.
 */
export const requireAuth = asyncHandler(async (req, _res, next) => {
  const token = extractBearerToken(req);
  if (!token) {
    throw new AppError('Authentication required. Please log in.', 401);
  }

  const decoded = jwt.verify(token, env.jwtSecret);
  const user = await User.findById(decoded.sub);
  if (!user) {
    throw new AppError('User account no longer exists.', 401);
  }

  req.user = user;
  next();
});

/**
 * Optionally decode JWT if present (for public routes that enhance responses when signed in).
 */
export const optionalAuth = async (req, _res, next) => {
  try {
    const token = extractBearerToken(req);
    if (token) {
      const decoded = jwt.verify(token, env.jwtSecret);
      const user = await User.findById(decoded.sub);
      if (user) req.user = user;
    }
  } catch {
    // Ignore invalid optional tokens on public endpoints
  }
  next();
};

/**
 * Enforce role-based access on protected backend endpoints.
 */
export const requireRole = (...allowedRoles) => (req, _res, next) => {
  if (!req.user) {
    return next(new AppError('Authentication required.', 401));
  }
  if (!allowedRoles.includes(req.user.role)) {
    return next(new AppError('Access denied. Insufficient permissions.', 403));
  }
  return next();
};

/**
 * Enforce that the user has an active enrollment in the requested course (admins bypass).
 */
export const requireEnrolledCourse = asyncHandler(async (req, _res, next) => {
  const courseId = req.params.courseId || req.body.courseId;
  if (!courseId) {
    throw new AppError('Course identifier is required.', 400);
  }

  if (req.user.role === 'admin') {
    return next();
  }

  const enrollment = await Enrollment.findOne({
    userId: req.user._id,
    courseId,
    status: 'active'
  });

  if (!enrollment) {
    throw new AppError('You must enroll and complete payment to access this course content.', 403);
  }

  req.enrollment = enrollment;
  next();
});
