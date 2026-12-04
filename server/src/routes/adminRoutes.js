import { Router } from 'express';
import {
  createCourse,
  createLesson,
  createModule,
  deleteCourse,
  deleteLesson,
  deleteModule,
  getAdminStats,
  getCourseCurriculumAdmin,
  listAdminCourses,
  listAdminEnrollments,
  listAdminUsers,
  updateCourse,
  updateLesson,
  updateModule,
  updateUserRole
} from '../controllers/adminController.js';
import { requireAuth, requireRole } from '../middleware/authMiddleware.js';

const router = Router();

router.use(requireAuth, requireRole('admin'));

router.get('/stats', getAdminStats);

router.get('/courses', listAdminCourses);
router.post('/courses', createCourse);
router.patch('/courses/:id', updateCourse);
router.delete('/courses/:id', deleteCourse);

router.get('/courses/:courseId/curriculum', getCourseCurriculumAdmin);
router.post('/courses/:courseId/modules', createModule);
router.patch('/modules/:moduleId', updateModule);
router.delete('/modules/:moduleId', deleteModule);

router.post('/modules/:moduleId/lessons', createLesson);
router.patch('/lessons/:lessonId', updateLesson);
router.delete('/lessons/:lessonId', deleteLesson);

router.get('/users', listAdminUsers);
router.patch('/users/:id/role', updateUserRole);
router.get('/enrollments', listAdminEnrollments);

export default router;
