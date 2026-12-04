import mongoose from 'mongoose';

const lessonSchema = new mongoose.Schema(
  {
    courseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      required: true,
      index: true
    },
    moduleId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Module',
      required: true,
      index: true
    },
    title: {
      type: String,
      required: [true, 'Lesson title is required'],
      trim: true,
      maxlength: 160
    },
    description: {
      type: String,
      trim: true,
      default: ''
    },
    videoUrl: {
      type: String,
      required: [true, 'Lesson video URL is required'],
      trim: true
    },
    durationSeconds: {
      type: Number,
      min: 1,
      default: 420
    },
    durationLabel: {
      type: String,
      default: '07:00'
    },
    order: {
      type: Number,
      required: true,
      min: 1,
      default: 1
    },
    isFreePreview: {
      type: Boolean,
      default: false
    },
    resources: [
      {
        title: { type: String, trim: true },
        url: { type: String, trim: true }
      }
    ]
  },
  {
    timestamps: true,
    collection: 'lessons'
  }
);

export const Lesson = mongoose.model('Lesson', lessonSchema);
