import mongoose from 'mongoose';

const paymentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    courseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      required: true,
      index: true
    },
    enrollmentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Enrollment',
      default: null
    },
    razorpayOrderId: {
      type: String,
      required: true,
      unique: true
    },
    razorpayPaymentId: {
      type: String,
      default: null
    },
    razorpaySignature: {
      type: String,
      default: null
    },
    amount: {
      type: Number,
      required: true,
      min: 0
    },
    currency: {
      type: String,
      default: 'INR'
    },
    gatewayMode: {
      type: String,
      enum: ['razorpay', 'sandbox'],
      default: 'razorpay'
    },
    status: {
      type: String,
      enum: ['created', 'verified', 'failed'],
      default: 'created',
      index: true
    },
    verifiedAt: {
      type: Date,
      default: null
    },
    failureReason: {
      type: String,
      default: ''
    }
  },
  {
    timestamps: true,
    collection: 'payments'
  }
);

export const Payment = mongoose.model('Payment', paymentSchema);
