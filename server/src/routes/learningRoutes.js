import { Router } from 'express';
import {
  authorizeSandboxPayment,
  createEnrollmentOrder,
  verifyPayment
} from '../controllers/paymentController.js';
import {
  getEnrolledCourseContent,
  getMyEnrollments,
  updateLessonProgress
} from '../controllers/learningController.js';
import { requireAuth, requireEnrolledCourse } from '../middleware/authMiddleware.js';

const router = Router();

router.post('/enrollments/:courseId/order', requireAuth, createEnrollmentOrder);
router.post('/payments/sandbox-authorize', requireAuth, authorizeSandboxPayment);
router.post('/payments/verify', requireAuth, verifyPayment);

router.get('/me/enrollments', requireAuth, getMyEnrollments);
router.get(
  '/learn/courses/:courseId',
  requireAuth,
  requireEnrolledCourse,
  getEnrolledCourseContent
);
router.patch('/lessons/:lessonId/progress', requireAuth, updateLessonProgress);

export default router;
