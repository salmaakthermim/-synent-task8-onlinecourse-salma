import { Course } from '../models/Course.js';
import { Enrollment } from '../models/Enrollment.js';
import { Lesson } from '../models/Lesson.js';
import { LessonProgress } from '../models/LessonProgress.js';
import { Module } from '../models/Module.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { lessonProgressSchema } from '../validators/courseValidators.js';

/**
 * Recalculate completed lessons count and completion percentage for a user's course enrollment.
 */
export const recalculateEnrollmentProgress = async (userId, courseId) => {
  const courseLessonIds = await Lesson.find({ courseId }).distinct('_id');
  const totalLessonsCount = courseLessonIds.length;

  const completedLessonsCount =
    totalLessonsCount === 0
      ? 0
      : await LessonProgress.countDocuments({
          userId,
          courseId,
          lessonId: { $in: courseLessonIds },
          isCompleted: true
        });

  const progressPercent =
    totalLessonsCount === 0
      ? 0
      : Math.min(100, Math.round((completedLessonsCount / totalLessonsCount) * 100));

  const enrollment = await Enrollment.findOne({ userId, courseId, status: 'active' });
  if (enrollment) {
    enrollment.totalLessonsCount = totalLessonsCount;
    enrollment.completedLessonsCount = completedLessonsCount;
    enrollment.progressPercent = progressPercent;
    enrollment.completedAt = progressPercent === 100 ? enrollment.completedAt || new Date() : null;
    await enrollment.save();
  }

  return {
    totalLessonsCount,
    completedLessonsCount,
    progressPercent
  };
};

/**
 * List authenticated student's active enrollments with course details and progress.
 */
export const getMyEnrollments = asyncHandler(async (req, res) => {
  const enrollments = await Enrollment.find({
    userId: req.user._id,
    status: 'active'
  })
    .populate({
      path: 'courseId',
      select: 'title slug subtitle category level price thumbnail instructorName duration'
    })
    .populate({
      path: 'paymentId',
      select: 'razorpayOrderId razorpayPaymentId amount currency verifiedAt gatewayMode'
    })
    .sort({ updatedAt: -1 })
    .lean();

  const validEnrollments = enrollments.filter((e) => Boolean(e.courseId));

  res.json({
    success: true,
    enrollments: validEnrollments
  });
});

/**
 * Serve full protected curriculum and video URLs to an enrolled student (or admin).
 */
export const getEnrolledCourseContent = asyncHandler(async (req, res) => {
  const { courseId } = req.params;

  const course = await Course.findById(courseId).lean();
  if (!course) {
    throw new AppError('Course not found.', 404);
  }

  const [modules, lessons, progressDocs] = await Promise.all([
    Module.find({ courseId }).sort({ order: 1, createdAt: 1 }).lean(),
    Lesson.find({ courseId }).sort({ order: 1, createdAt: 1 }).lean(),
    LessonProgress.find({ userId: req.user._id, courseId }).lean()
  ]);

  const progressMap = new Map(progressDocs.map((p) => [p.lessonId.toString(), p]));
  const lessonsByModule = new Map();

  for (const lesson of lessons) {
    const modKey = lesson.moduleId.toString();
    if (!lessonsByModule.has(modKey)) lessonsByModule.set(modKey, []);
    const prog = progressMap.get(lesson._id.toString());
    lessonsByModule.get(modKey).push({
      ...lesson,
      isCompleted: Boolean(prog?.isCompleted),
      watchedSeconds: prog?.watchedSeconds || 0,
      completedAt: prog?.completedAt || null
    });
  }

  const curriculum = modules.map((mod) => ({
    ...mod,
    lessons: lessonsByModule.get(mod._id.toString()) || []
  }));

  const progressSummary = await recalculateEnrollmentProgress(req.user._id, courseId);

  res.json({
    success: true,
    course,
    curriculum,
    progress: {
      ...progressSummary,
      lastAccessedLessonId: req.enrollment?.lastAccessedLessonId || null
    }
  });
});

/**
 * Mark a lesson completed/incomplete or update watched seconds, recalculating course percentage.
 */
export const updateLessonProgress = asyncHandler(async (req, res) => {
  const { lessonId } = req.params;
  const data = lessonProgressSchema.parse(req.body);

  const lesson = await Lesson.findById(lessonId);
  if (!lesson) {
    throw new AppError('Lesson not found.', 404);
  }

  let enrollment = null;
  if (req.user.role !== 'admin') {
    enrollment = await Enrollment.findOne({
      userId: req.user._id,
      courseId: lesson.courseId,
      status: 'active'
    });
    if (!enrollment) {
      throw new AppError('You must be enrolled in this course to update lesson progress.', 403);
    }
  }

  let progressDoc = await LessonProgress.findOne({
    userId: req.user._id,
    lessonId: lesson._id
  });

  if (!progressDoc) {
    progressDoc = new LessonProgress({
      userId: req.user._id,
      courseId: lesson.courseId,
      lessonId: lesson._id
    });
  }

  if (typeof data.isCompleted === 'boolean') {
    progressDoc.isCompleted = data.isCompleted;
    progressDoc.completedAt = data.isCompleted ? new Date() : null;
  }

  if (typeof data.watchedSeconds === 'number') {
    progressDoc.watchedSeconds = data.watchedSeconds;
  }

  await progressDoc.save();

  if (enrollment) {
    enrollment.lastAccessedLessonId = lesson._id;
    await enrollment.save();
  }

  const courseProgress = await recalculateEnrollmentProgress(req.user._id, lesson.courseId);

  res.json({
    success: true,
    message: progressDoc.isCompleted
      ? 'Lesson marked as completed!'
      : 'Lesson progress updated.',
    lessonProgress: progressDoc,
    courseProgress
  });
});
