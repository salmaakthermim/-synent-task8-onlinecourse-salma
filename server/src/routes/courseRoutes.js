import { Router } from 'express';
import {
  getCategories,
  getCourseDetails,
  listCourses
} from '../controllers/courseController.js';
import { optionalAuth } from '../middleware/authMiddleware.js';

const router = Router();

router.get('/', listCourses);
router.get('/categories', getCategories);
router.get('/:id', optionalAuth, getCourseDetails);

export default router;
