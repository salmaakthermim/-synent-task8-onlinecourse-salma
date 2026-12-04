import mongoose from 'mongoose';

const moduleSchema = new mongoose.Schema(
  {
    courseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      required: true,
      index: true
    },
    title: {
      type: String,
      required: [true, 'Module title is required'],
      trim: true,
      maxlength: 140
    },
    description: {
      type: String,
      trim: true,
      default: ''
    },
    order: {
      type: Number,
      required: true,
      min: 1,
      default: 1
    }
  },
  {
    timestamps: true,
    collection: 'modules'
  }
);

export const Module = mongoose.model('Module', moduleSchema);
