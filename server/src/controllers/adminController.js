import { Course } from '../models/Course.js';
import { Enrollment } from '../models/Enrollment.js';
import { Lesson } from '../models/Lesson.js';
import { LessonProgress } from '../models/LessonProgress.js';
import { Module } from '../models/Module.js';
import { Payment } from '../models/Payment.js';
import { User } from '../models/User.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { recalculateEnrollmentProgress } from './learningController.js';
import {
  courseBodySchema,
  courseUpdateSchema,
  lessonBodySchema,
  moduleBodySchema
} from '../validators/courseValidators.js';

const syncEnrollmentsLessonTotals = async (courseId) => {
  const activeEnrollments = await Enrollment.find({ courseId, status: 'active' }).select('userId');
  await Promise.all(
    activeEnrollments.map((enr) => recalculateEnrollmentProgress(enr.userId, courseId))
  );
};

export const getAdminStats = asyncHandler(async (_req, res) => {
  const [
    totalUsers,
    verifiedUsers,
    totalCourses,
    publishedCourses,
    activeEnrollments,
    revenueAgg,
    recentEnrollments
  ] = await Promise.all([
    User.countDocuments(),
    User.countDocuments({ isEmailVerified: true }),
    Course.countDocuments(),
    Course.countDocuments({ isPublished: true }),
    Enrollment.countDocuments({ status: 'active' }),
    Payment.aggregate([
      { $match: { status: 'verified' } },
      { $group: { _id: null, totalPaise: { $sum: '$amount' }, count: { $sum: 1 } } }
    ]),
    Enrollment.find({ status: 'active' })
      .populate('userId', 'name email')
      .populate('courseId', 'title price')
      .populate('paymentId', 'razorpayOrderId razorpayPaymentId amount status gatewayMode')
      .sort({ enrolledAt: -1, createdAt: -1 })
      .limit(8)
      .lean()
  ]);

  const totalRevenueInr = Math.round((revenueAgg[0]?.totalPaise || 0) / 100);

  res.json({
    success: true,
    stats: {
      totalUsers,
      verifiedUsers,
      totalCourses,
      publishedCourses,
      activeEnrollments,
      totalRevenueInr,
      verifiedPaymentsCount: revenueAgg[0]?.count || 0
    },
    recentEnrollments
  });
});

export const listAdminCourses = asyncHandler(async (_req, res) => {
  const courses = await Course.find().sort({ createdAt: -1 }).lean();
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

  const modMap = new Map(moduleCounts.map((m) => [m._id.toString(), m.count]));
  const lesMap = new Map(lessonCounts.map((l) => [l._id.toString(), l.count]));

  res.json({
    success: true,
    courses: courses.map((c) => ({
      ...c,
      modulesCount: modMap.get(c._id.toString()) || 0,
      lessonsCount: lesMap.get(c._id.toString()) || 0
    }))
  });
});

export const createCourse = asyncHandler(async (req, res) => {
  const data = courseBodySchema.parse(req.body);
  const course = await Course.create({
    ...data,
    createdBy: req.user._id
  });

  res.status(201).json({
    success: true,
    message: 'Course created successfully.',
    course
  });
});

export const updateCourse = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const data = courseUpdateSchema.parse(req.body);

  const course = await Course.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true
  });

  if (!course) {
    throw new AppError('Course not found.', 404);
  }

  res.json({
    success: true,
    message: 'Course updated successfully.',
    course
  });
});

export const deleteCourse = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const course = await Course.findById(id);
  if (!course) {
    throw new AppError('Course not found.', 404);
  }

  await Promise.all([
    Module.deleteMany({ courseId: id }),
    Lesson.deleteMany({ courseId: id }),
    LessonProgress.deleteMany({ courseId: id }),
    Enrollment.deleteMany({ courseId: id }),
    Payment.deleteMany({ courseId: id }),
    Course.findByIdAndDelete(id)
  ]);

  res.json({
    success: true,
    message: 'Course and associated modules/lessons deleted.'
  });
});

export const getCourseCurriculumAdmin = asyncHandler(async (req, res) => {
  const { courseId } = req.params;
  const course = await Course.findById(courseId).lean();
  if (!course) {
    throw new AppError('Course not found.', 404);
  }

  const [modules, lessons] = await Promise.all([
    Module.find({ courseId }).sort({ order: 1, createdAt: 1 }).lean(),
    Lesson.find({ courseId }).sort({ order: 1, createdAt: 1 }).lean()
  ]);

  const lessonsMap = new Map();
  for (const lesson of lessons) {
    const key = lesson.moduleId.toString();
    if (!lessonsMap.has(key)) lessonsMap.set(key, []);
    lessonsMap.get(key).push(lesson);
  }

  res.json({
    success: true,
    course,
    curriculum: modules.map((m) => ({
      ...m,
      lessons: lessonsMap.get(m._id.toString()) || []
    }))
  });
});

export const createModule = asyncHandler(async (req, res) => {
  const { courseId } = req.params;
  const course = await Course.findById(courseId);
  if (!course) throw new AppError('Course not found.', 404);

  const data = moduleBodySchema.parse(req.body);
  const existingCount = await Module.countDocuments({ courseId });

  const mod = await Module.create({
    courseId,
    title: data.title,
    description: data.description,
    order: data.order || existingCount + 1
  });

  res.status(201).json({
    success: true,
    message: 'Module added successfully.',
    module: mod
  });
});

export const updateModule = asyncHandler(async (req, res) => {
  const { moduleId } = req.params;
  const data = moduleBodySchema.partial().parse(req.body);

  const mod = await Module.findByIdAndUpdate(moduleId, data, {
    new: true,
    runValidators: true
  });
  if (!mod) throw new AppError('Module not found.', 404);

  res.json({
    success: true,
    message: 'Module updated successfully.',
    module: mod
  });
});

export const deleteModule = asyncHandler(async (req, res) => {
  const { moduleId } = req.params;
  const mod = await Module.findById(moduleId);
  if (!mod) throw new AppError('Module not found.', 404);

  const lessonIds = await Lesson.find({ moduleId }).distinct('_id');
  await Promise.all([
    LessonProgress.deleteMany({ lessonId: { $in: lessonIds } }),
    Lesson.deleteMany({ moduleId }),
    Module.findByIdAndDelete(moduleId)
  ]);

  await syncEnrollmentsLessonTotals(mod.courseId);

  res.json({
    success: true,
    message: 'Module and its lessons deleted successfully.'
  });
});

export const createLesson = asyncHandler(async (req, res) => {
  const { moduleId } = req.params;
  const mod = await Module.findById(moduleId);
  if (!mod) throw new AppError('Module not found.', 404);

  const data = lessonBodySchema.parse(req.body);
  const existingCount = await Lesson.countDocuments({ moduleId });

  const lesson = await Lesson.create({
    ...data,
    courseId: mod.courseId,
    moduleId: mod._id,
    order: data.order || existingCount + 1
  });

  await syncEnrollmentsLessonTotals(mod.courseId);

  res.status(201).json({
    success: true,
    message: 'Lesson added successfully.',
    lesson
  });
});

export const updateLesson = asyncHandler(async (req, res) => {
  const { lessonId } = req.params;
  const data = lessonBodySchema.partial().parse(req.body);

  const lesson = await Lesson.findByIdAndUpdate(lessonId, data, {
    new: true,
    runValidators: true
  });
  if (!lesson) throw new AppError('Lesson not found.', 404);

  res.json({
    success: true,
    message: 'Lesson updated successfully.',
    lesson
  });
});

export const deleteLesson = asyncHandler(async (req, res) => {
  const { lessonId } = req.params;
  const lesson = await Lesson.findById(lessonId);
  if (!lesson) throw new AppError('Lesson not found.', 404);

  await Promise.all([
    LessonProgress.deleteMany({ lessonId }),
    Lesson.findByIdAndDelete(lessonId)
  ]);

  await syncEnrollmentsLessonTotals(lesson.courseId);

  res.json({
    success: true,
    message: 'Lesson deleted successfully.'
  });
});

export const listAdminUsers = asyncHandler(async (req, res) => {
  const { search = '', role = '' } = req.query;
  const filter = {};
  if (role && role !== 'All') filter.role = role;
  if (search.trim()) {
    const regex = new RegExp(search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    filter.$or = [{ name: regex }, { email: regex }];
  }

  const users = await User.find(filter).sort({ createdAt: -1 }).lean();

  const enrollmentCounts = await Enrollment.aggregate([
    { $match: { status: 'active' } },
    { $group: { _id: '$userId', count: { $sum: 1 } } }
  ]);
  const enrMap = new Map(enrollmentCounts.map((e) => [e._id.toString(), e.count]));

  res.json({
    success: true,
    users: users.map((u) => ({
      id: u._id,
      name: u.name,
      email: u.email,
      role: u.role,
      isEmailVerified: u.isEmailVerified,
      authProvider: u.authProvider,
      enrollmentsCount: enrMap.get(u._id.toString()) || 0,
      createdAt: u.createdAt
    }))
  });
});

export const updateUserRole = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { role } = req.body;

  if (!['student', 'admin'].includes(role)) {
    throw new AppError('Invalid role specified.', 400);
  }
  if (id === req.user._id.toString() && role !== 'admin') {
    throw new AppError('You cannot remove your own admin privileges.', 400);
  }

  const user = await User.findByIdAndUpdate(id, { role }, { new: true });
  if (!user) throw new AppError('User not found.', 404);

  res.json({
    success: true,
    message: `User role updated to ${role}.`,
    user: user.toSafeObject()
  });
});

export const listAdminEnrollments = asyncHandler(async (_req, res) => {
  const enrollments = await Enrollment.find()
    .populate('userId', 'name email isEmailVerified')
    .populate('courseId', 'title category price')
    .populate(
      'paymentId',
      'razorpayOrderId razorpayPaymentId amount currency status gatewayMode verifiedAt'
    )
    .sort({ createdAt: -1 })
    .lean();

  res.json({
    success: true,
    enrollments
  });
});
