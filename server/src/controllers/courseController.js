import mongoose from 'mongoose';
import { Course } from '../models/Course.js';
import { Module } from '../models/Module.js';
import { Lesson } from '../models/Lesson.js';
import { Enrollment } from '../models/Enrollment.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

/**
 * List published courses with search, category, level, sorting, and pagination.
 */
export const listCourses = asyncHandler(async (req, res) => {
  const {
    search = '',
    category = '',
    level = '',
    sort = 'popular',
    page = 1,
    limit = 12
  } = req.query;

  const filter = { isPublished: true };

  if (category && category !== 'All') {
    filter.category = category;
  }

  if (level && level !== 'All') {
    filter.level = level;
  }

  if (search.trim()) {
    const regex = new RegExp(search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    filter.$or = [
      { title: regex },
      { subtitle: regex },
      { description: regex },
      { category: regex },
      { instructorName: regex }
    ];
  }

  const sortMap = {
    popular: { enrolledCount: -1, createdAt: -1 },
    newest: { createdAt: -1 },
    price_asc: { price: 1 },
    price_desc: { price: -1 },
    rating: { rating: -1, enrolledCount: -1 }
  };

  const pageNum = Math.max(1, Number(page) || 1);
  const limitNum = Math.min(50, Math.max(1, Number(limit) || 12));
  const skip = (pageNum - 1) * limitNum;

  const [courses, total] = await Promise.all([
    Course.find(filter)
      .sort(sortMap[sort] || sortMap.popular)
      .skip(skip)
      .limit(limitNum)
      .lean(),
    Course.countDocuments(filter)
  ]);

  const courseIds = courses.map((c) => c._id);

  const [moduleCounts, lessonCounts] = await Promise.all([
    Module.aggregate([
      { $match: { courseId: { $in: courseIds } } },
      { $group: { _id: '$courseId', count: { $sum: 1 } } }
    ]),
    Lesson.aggregate([
      { $match: { courseId: { $in: courseIds } } },
      { $group: { _id: '$courseId', count: { $sum: 1 } } }
    ])
  ]);

  const moduleMap = new Map(moduleCounts.map((m) => [m._id.toString(), m.count]));
  const lessonMap = new Map(lessonCounts.map((l) => [l._id.toString(), l.count]));

  const enriched = courses.map((course) => ({
    ...course,
    modulesCount: moduleMap.get(course._id.toString()) || 0,
    lessonsCount: lessonMap.get(course._id.toString()) || 0
  }));

  res.json({
    success: true,
    courses: enriched,
    pagination: {
      total,
      page: pageNum,
      limit: limitNum,
      totalPages: Math.ceil(total / limitNum) || 1
    }
  });
});

/**
 * Return distinct published categories with course counts.
 */
export const getCategories = asyncHandler(async (_req, res) => {
  const categories = await Course.aggregate([
    { $match: { isPublished: true } },
    { $group: { _id: '$category', count: { $sum: 1 } } },
    { $sort: { count: -1, _id: 1 } }
  ]);

  res.json({
    success: true,
    categories: categories.map((c) => ({ name: c._id, count: c.count }))
  });
});

/**
 * Get public course details along with ordered modules and lesson metadata.
 * Strips protected videoUrl unless the lesson is marked isFreePreview or the requester is enrolled/admin.
 */
export const getCourseDetails = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const query = mongoose.isValidObjectId(id) ? { _id: id } : { slug: id };

  const course = await Course.findOne(query).lean();
  if (!course || (!course.isPublished && req.user?.role !== 'admin')) {
    throw new AppError('Course not found.', 404);
  }

  let isEnrolled = false;
  let enrollment = null;

  if (req.user) {
    if (req.user.role === 'admin') {
      isEnrolled = true;
    } else {
      enrollment = await Enrollment.findOne({
        userId: req.user._id,
        courseId: course._id,
        status: 'active'
      }).lean();
      isEnrolled = Boolean(enrollment);
    }
  }

  const [modules, lessons] = await Promise.all([
    Module.find({ courseId: course._id }).sort({ order: 1, createdAt: 1 }).lean(),
    Lesson.find({ courseId: course._id }).sort({ order: 1, createdAt: 1 }).lean()
  ]);

  const lessonsByModule = new Map();
  for (const lesson of lessons) {
    const key = lesson.moduleId.toString();
    if (!lessonsByModule.has(key)) lessonsByModule.set(key, []);
    const canViewMedia = isEnrolled || lesson.isFreePreview;
    lessonsByModule.get(key).push({
      _id: lesson._id,
      moduleId: lesson.moduleId,
      title: lesson.title,
      description: lesson.description,
      durationSeconds: lesson.durationSeconds,
      durationLabel: lesson.durationLabel,
      order: lesson.order,
      isFreePreview: lesson.isFreePreview,
      ...(canViewMedia ? { videoUrl: lesson.videoUrl, resources: lesson.resources } : {})
    });
  }

  const curriculum = modules.map((mod) => ({
    ...mod,
    lessons: lessonsByModule.get(mod._id.toString()) || []
  }));

  res.json({
    success: true,
    course: {
      ...course,
      modulesCount: modules.length,
      lessonsCount: lessons.length
    },
    curriculum,
    isEnrolled,
    enrollment: enrollment
      ? {
          id: enrollment._id,
          progressPercent: enrollment.progressPercent,
          completedLessonsCount: enrollment.completedLessonsCount,
          totalLessonsCount: enrollment.totalLessonsCount,
          enrolledAt: enrollment.enrolledAt
        }
      : null
  });
});
