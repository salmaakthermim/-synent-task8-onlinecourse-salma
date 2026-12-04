import { Router } from 'express';
import {
  changePassword,
  firebaseLogin,
  forgotPassword,
  getMe,
  login,
  register,
  resendVerification,
  resetPassword,
  updateProfile,
  verifyEmail
} from '../controllers/authController.js';
import { requireAuth } from '../middleware/authMiddleware.js';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.post('/firebase', firebaseLogin);
router.post('/verify-email', verifyEmail);
router.post('/resend-verification', requireAuth, resendVerification);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);
router.get('/me', requireAuth, getMe);
router.patch('/profile', requireAuth, updateProfile);
router.patch('/change-password', requireAuth, changePassword);

export default router;
