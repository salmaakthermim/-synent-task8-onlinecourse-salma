import crypto from 'crypto';
import Razorpay from 'razorpay';
import { env } from '../config/env.js';
import { Course } from '../models/Course.js';
import { Enrollment } from '../models/Enrollment.js';
import { Lesson } from '../models/Lesson.js';
import { Payment } from '../models/Payment.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { createHmacSignature, verifyHmacSignature } from '../utils/crypto.js';
import { sendEnrollmentConfirmationEmail } from '../services/emailService.js';
import { verifyPaymentSchema } from '../validators/courseValidators.js';

const getSandboxSecret = () => `${env.jwtSecret}_sandbox_razorpay_hmac`;

const activateEnrollmentAndNotify = async ({ user, course, enrollment, payment }) => {
  const totalLessonsCount = await Lesson.countDocuments({ courseId: course._id });

  enrollment.status = 'active';
  enrollment.paymentId = payment._id;
  enrollment.enrolledAt = enrollment.enrolledAt || new Date();
  enrollment.totalLessonsCount = totalLessonsCount;
  await enrollment.save();

  await Course.findByIdAndUpdate(course._id, { $inc: { enrolledCount: 1 } });

  await sendEnrollmentConfirmationEmail({
    to: user.email,
    name: user.name,
    courseTitle: course.title,
    amountPaidInr: Math.round(payment.amount / 100),
    orderId: payment.razorpayOrderId,
    courseUrl: `${env.clientUrl}/learn/${course._id}`
  });

  return enrollment;
};

/**
 * Create a Razorpay Test Mode order using the course price directly from MongoDB.
 */
export const createEnrollmentOrder = asyncHandler(async (req, res) => {
  const { courseId } = req.params;
  const course = await Course.findOne({ _id: courseId, isPublished: true });
  if (!course) {
    throw new AppError('Course not found or is currently unavailable.', 404);
  }

  let enrollment = await Enrollment.findOne({
    userId: req.user._id,
    courseId: course._id
  });

  if (enrollment && enrollment.status === 'active') {
    throw new AppError('You are already enrolled in this course.', 409);
  }

  const totalLessonsCount = await Lesson.countDocuments({ courseId: course._id });

  if (!enrollment) {
    enrollment = await Enrollment.create({
      userId: req.user._id,
      courseId: course._id,
      status: 'pending',
      totalLessonsCount
    });
  } else {
    enrollment.totalLessonsCount = totalLessonsCount;
    await enrollment.save();
  }

  // Handle free courses seamlessly without requiring checkout popup
  if (course.price === 0) {
    const freeOrderId = `order_free_${crypto.randomBytes(8).toString('hex')}`;
    const payment = await Payment.create({
      userId: req.user._id,
      courseId: course._id,
      enrollmentId: enrollment._id,
      razorpayOrderId: freeOrderId,
      razorpayPaymentId: `pay_free_${crypto.randomBytes(6).toString('hex')}`,
      amount: 0,
      currency: course.currency || 'INR',
      gatewayMode: 'sandbox',
      status: 'verified',
      verifiedAt: new Date()
    });

    await activateEnrollmentAndNotify({ user: req.user, course, enrollment, payment });

    return res.status(201).json({
      success: true,
      freeEnrollment: true,
      message: 'Enrolled in free course successfully!',
      enrollment
    });
  }

  const amountInPaise = Math.round(course.price * 100);
  const currency = course.currency || 'INR';
  const receipt = `rcpt_${course._id.toString().slice(-6)}_${Date.now().toString().slice(-8)}`;

  let orderId;
  let gatewayMode = 'sandbox';
  let keyId = 'rzp_test_local_sandbox';

  if (env.razorpay.isLiveConfigured) {
    const razorpay = new Razorpay({
      key_id: env.razorpay.keyId,
      key_secret: env.razorpay.keySecret
    });

    try {
      const rzpOrder = await razorpay.orders.create({
        amount: amountInPaise,
        currency,
        receipt,
        notes: {
          courseId: course._id.toString(),
          userId: req.user._id.toString()
        }
      });

      orderId = rzpOrder.id;
      gatewayMode = 'razorpay';
      keyId = env.razorpay.keyId;
    } catch (rzpErr) {
      const reason = rzpErr?.error?.description || rzpErr?.message || 'Razorpay order creation failed.';
      throw new AppError(`Razorpay error: ${reason}`, rzpErr?.statusCode || 502);
    }
  } else {
    orderId = `order_test_${crypto.randomBytes(8).toString('hex')}`;
  }

  const payment = await Payment.create({
    userId: req.user._id,
    courseId: course._id,
    enrollmentId: enrollment._id,
    razorpayOrderId: orderId,
    amount: amountInPaise,
    currency,
    gatewayMode,
    status: 'created'
  });

  res.status(201).json({
    success: true,
    freeEnrollment: false,
    gatewayMode,
    keyId,
    order: {
      id: payment.razorpayOrderId,
      amount: payment.amount,
      currency: payment.currency,
      receipt
    },
    course: {
      id: course._id,
      title: course.title,
      price: course.price,
      thumbnail: course.thumbnail
    },
    prefill: {
      name: req.user.name,
      email: req.user.email,
      ...(req.user.phone ? { contact: req.user.phone } : {})
    }
  });
});

/**
 * Simulate Razorpay gateway signature issuance ONLY when running in Local Sandbox Test Mode.
 * The signed payload still goes through POST /api/payments/verify for HMAC verification.
 */
export const authorizeSandboxPayment = asyncHandler(async (req, res) => {
  const { orderId, simulateFailure = false } = req.body;
  if (!orderId) {
    throw new AppError('Order ID is required.', 400);
  }

  const payment = await Payment.findOne({
    razorpayOrderId: orderId,
    userId: req.user._id
  });

  if (!payment) {
    throw new AppError('Payment order not found.', 404);
  }

  if (payment.gatewayMode !== 'sandbox') {
    throw new AppError('Sandbox authorization is disabled for live Razorpay orders.', 403);
  }

  if (payment.status === 'verified') {
    throw new AppError('This payment has already been verified.', 409);
  }

  if (simulateFailure) {
    payment.status = 'failed';
    payment.failureReason = 'Simulated test card decline in Razorpay Sandbox';
    await payment.save();
    return res.status(400).json({
      success: false,
      message: 'Test payment declined. Enrollment remains inactive.'
    });
  }

  const paymentId = `pay_test_${crypto.randomBytes(8).toString('hex')}`;
  const signature = createHmacSignature(`${orderId}|${paymentId}`, getSandboxSecret());

  res.json({
    success: true,
    razorpay_order_id: orderId,
    razorpay_payment_id: paymentId,
    razorpay_signature: signature
  });
});

/**
 * Verify Razorpay HMAC-SHA256 signature on backend and activate enrollment ONLY on match.
 */
export const verifyPayment = asyncHandler(async (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
    verifyPaymentSchema.parse(req.body);

  const payment = await Payment.findOne({
    razorpayOrderId: razorpay_order_id,
    userId: req.user._id
  });

  if (!payment) {
    throw new AppError('Payment order record not found for your account.', 404);
  }

  if (payment.status === 'verified') {
    const existingEnrollment = await Enrollment.findById(payment.enrollmentId);
    return res.json({
      success: true,
      message: 'Payment already verified and enrollment is active.',
      enrollment: existingEnrollment
    });
  }

  const secret =
    payment.gatewayMode === 'razorpay' ? env.razorpay.keySecret : getSandboxSecret();

  const payload = `${razorpay_order_id}|${razorpay_payment_id}`;
  const isValidSignature = verifyHmacSignature(payload, razorpay_signature, secret);

  if (!isValidSignature) {
    payment.status = 'failed';
    payment.razorpayPaymentId = razorpay_payment_id;
    payment.razorpaySignature = razorpay_signature;
    payment.failureReason = 'Signature verification mismatch';
    await payment.save();
    throw new AppError('Payment signature verification failed. Enrollment not activated.', 400);
  }

  payment.razorpayPaymentId = razorpay_payment_id;
  payment.razorpaySignature = razorpay_signature;
  payment.status = 'verified';
  payment.verifiedAt = new Date();
  await payment.save();

  const [course, enrollment] = await Promise.all([
    Course.findById(payment.courseId),
    Enrollment.findById(payment.enrollmentId)
  ]);

  if (!course || !enrollment) {
    throw new AppError('Associated course or enrollment record is missing.', 404);
  }

  await activateEnrollmentAndNotify({ user: req.user, course, enrollment, payment });

  res.json({
    success: true,
    message: 'Payment verified and course enrollment activated!',
    payment: {
      id: payment._id,
      orderId: payment.razorpayOrderId,
      paymentId: payment.razorpayPaymentId,
      amount: payment.amount,
      currency: payment.currency,
      status: payment.status,
      verifiedAt: payment.verifiedAt
    },
    enrollment
  });
});
