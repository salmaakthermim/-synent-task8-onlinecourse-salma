import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { User } from '../models/User.js';
import { EmailToken } from '../models/EmailToken.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { createOneTimeToken, hashToken } from '../utils/crypto.js';
import {
  sendPasswordResetEmail,
  sendVerificationEmail
} from '../services/emailService.js';
import { verifyFirebaseIdToken } from '../services/firebaseAuthService.js';
import {
  changePasswordSchema,
  firebaseAuthSchema,
  forgotPasswordSchema,
  loginSchema,
  registerSchema,
  resetPasswordSchema,
  updateProfileSchema,
  verifyEmailSchema
} from '../validators/authValidators.js';

const signAppToken = (user) => {
  return jwt.sign(
    { sub: user._id.toString(), role: user.role, email: user.email },
    env.jwtSecret,
    { expiresIn: env.jwtExpiresIn }
  );
};

const issueEmailToken = async (userId, type, ttlMs) => {
  // Invalidate any previously unused tokens of the same type
  await EmailToken.updateMany(
    { userId, type, usedAt: null },
    { $set: { usedAt: new Date() } }
  );

  const { rawToken, tokenHash } = createOneTimeToken(32);
  await EmailToken.create({
    userId,
    tokenHash,
    type,
    expiresAt: new Date(Date.now() + ttlMs)
  });

  return rawToken;
};

export const register = asyncHandler(async (req, res) => {
  const data = registerSchema.parse(req.body);

  const existing = await User.findOne({ email: data.email });
  if (existing) {
    throw new AppError('An account with this email already exists.', 409);
  }

  const user = await User.create({
    name: data.name,
    email: data.email,
    password: data.password,
    role: 'student',
    isEmailVerified: false,
    authProvider: 'local'
  });

  const rawToken = await issueEmailToken(user._id, 'verify-email', 24 * 60 * 60 * 1000);
  const verifyUrl = `${env.clientUrl}/verify-email?token=${rawToken}`;
  await sendVerificationEmail({ to: user.email, name: user.name, verifyUrl });

  const token = signAppToken(user);

  res.status(201).json({
    success: true,
    message: 'Registration successful. Please check your email to verify your account.',
    token,
    user: user.toSafeObject()
  });
});

export const login = asyncHandler(async (req, res) => {
  const data = loginSchema.parse(req.body);

  const user = await User.findOne({ email: data.email }).select('+password');
  if (!user || !(await user.comparePassword(data.password))) {
    throw new AppError('Invalid email or password.', 401);
  }

  const token = signAppToken(user);

  res.json({
    success: true,
    message: 'Logged in successfully.',
    token,
    user: user.toSafeObject()
  });
});

export const firebaseLogin = asyncHandler(async (req, res) => {
  const { idToken } = firebaseAuthSchema.parse(req.body);
  const firebaseUser = await verifyFirebaseIdToken(idToken);

  let user = await User.findOne({ email: firebaseUser.email });
  if (!user) {
    user = await User.create({
      name: firebaseUser.name,
      email: firebaseUser.email,
      avatar: firebaseUser.avatar,
      role: 'student',
      isEmailVerified: firebaseUser.emailVerified,
      authProvider: 'firebase',
      firebaseUid: firebaseUser.uid
    });
  } else {
    let dirty = false;
    if (!user.firebaseUid) {
      user.firebaseUid = firebaseUser.uid;
      dirty = true;
    }
    if (!user.isEmailVerified && firebaseUser.emailVerified) {
      user.isEmailVerified = true;
      dirty = true;
    }
    if (!user.avatar && firebaseUser.avatar) {
      user.avatar = firebaseUser.avatar;
      dirty = true;
    }
    if (dirty) await user.save();
  }

  const token = signAppToken(user);
  res.json({
    success: true,
    message: 'Signed in via Firebase successfully.',
    token,
    user: user.toSafeObject()
  });
});

export const verifyEmail = asyncHandler(async (req, res) => {
  const { token } = verifyEmailSchema.parse(req.body);
  const tokenHash = hashToken(token);

  const tokenDoc = await EmailToken.findOne({
    tokenHash,
    type: 'verify-email',
    usedAt: null,
    expiresAt: { $gt: new Date() }
  });

  if (!tokenDoc) {
    throw new AppError('Verification token is invalid, expired, or already used.', 400);
  }

  const user = await User.findById(tokenDoc.userId);
  if (!user) {
    throw new AppError('User account not found.', 404);
  }

  user.isEmailVerified = true;
  await user.save();

  tokenDoc.usedAt = new Date();
  await tokenDoc.save();

  res.json({
    success: true,
    message: 'Email verified successfully! Your account is now verified.',
    user: user.toSafeObject()
  });
});

export const resendVerification = asyncHandler(async (req, res) => {
  const user = req.user;
  if (user.isEmailVerified) {
    return res.json({
      success: true,
      message: 'Your email address is already verified.'
    });
  }

  const rawToken = await issueEmailToken(user._id, 'verify-email', 24 * 60 * 60 * 1000);
  const verifyUrl = `${env.clientUrl}/verify-email?token=${rawToken}`;
  await sendVerificationEmail({ to: user.email, name: user.name, verifyUrl });

  res.json({
    success: true,
    message: 'A new verification link has been sent to your email address.'
  });
});

export const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = forgotPasswordSchema.parse(req.body);
  const user = await User.findOne({ email });

  if (user) {
    const rawToken = await issueEmailToken(user._id, 'reset-password', 30 * 60 * 1000);
    const resetUrl = `${env.clientUrl}/reset-password?token=${rawToken}`;
    await sendPasswordResetEmail({ to: user.email, name: user.name, resetUrl });
  }

  res.json({
    success: true,
    message: 'If an account matches that email, a one-time password reset link has been sent.'
  });
});

export const resetPassword = asyncHandler(async (req, res) => {
  const { token, password } = resetPasswordSchema.parse(req.body);
  const tokenHash = hashToken(token);

  const tokenDoc = await EmailToken.findOne({
    tokenHash,
    type: 'reset-password',
    usedAt: null,
    expiresAt: { $gt: new Date() }
  });

  if (!tokenDoc) {
    throw new AppError('Password reset token is invalid, expired, or already used.', 400);
  }

  const user = await User.findById(tokenDoc.userId).select('+password');
  if (!user) {
    throw new AppError('User account not found.', 404);
  }

  user.password = password;
  await user.save();

  tokenDoc.usedAt = new Date();
  await tokenDoc.save();

  res.json({
    success: true,
    message: 'Password has been reset successfully. You can now log in with your new password.'
  });
});

export const getMe = asyncHandler(async (req, res) => {
  res.json({
    success: true,
    user: req.user.toSafeObject()
  });
});

export const updateProfile = asyncHandler(async (req, res) => {
  const data = updateProfileSchema.parse(req.body);
  req.user.name = data.name;
  req.user.bio = data.bio;
  req.user.phone = data.phone;
  if (data.avatar !== undefined) req.user.avatar = data.avatar;
  await req.user.save();

  res.json({
    success: true,
    message: 'Profile updated successfully.',
    user: req.user.toSafeObject()
  });
});

export const changePassword = asyncHandler(async (req, res) => {
  const data = changePasswordSchema.parse(req.body);
  const user = await User.findById(req.user._id).select('+password');

  if (!user.password) {
    throw new AppError(
      'This account was created with Google Sign-In. Use Forgot Password to set a local password.',
      400
    );
  }

  const matches = await user.comparePassword(data.currentPassword);
  if (!matches) {
    throw new AppError('Current password is incorrect.', 400);
  }

  user.password = data.newPassword;
  await user.save();

  res.json({
    success: true,
    message: 'Password updated successfully.'
  });
});
