import mongoose from 'mongoose';

const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Course title is required'],
      trim: true,
      maxlength: 140
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true
    },
    subtitle: {
      type: String,
      trim: true,
      maxlength: 220,
      default: ''
    },
    description: {
      type: String,
      required: [true, 'Course description is required'],
      trim: true
    },
    category: {
      type: String,
      required: [true, 'Course category is required'],
      trim: true,
      index: true
    },
    level: {
      type: String,
      enum: ['Beginner', 'Intermediate', 'Advanced'],
      default: 'Beginner',
      index: true
    },
    price: {
      type: Number,
      required: [true, 'Course price is required'],
      min: 0
    },
    originalPrice: {
      type: Number,
      min: 0,
      default: 0
    },
    currency: {
      type: String,
      default: 'INR'
    },
    thumbnail: {
      type: String,
      default: ''
    },
    instructorName: {
      type: String,
      default: 'Salma Akther Mim'
    },
    instructorRole: {
      type: String,
      default: 'Senior Full-Stack Instructor'
    },
    duration: {
      type: String,
      default: '8h 30m'
    },
    highlights: {
      type: [String],
      default: []
    },
    requirements: {
      type: [String],
      default: []
    },
    rating: {
      type: Number,
      min: 0,
      max: 5,
      default: 4.8
    },
    enrolledCount: {
      type: Number,
      default: 0
    },
    isPublished: {
      type: Boolean,
      default: true,
      index: true
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  },
  {
    timestamps: true,
    collection: 'courses'
  }
);

courseSchema.pre('validate', function generateSlug(next) {
  if (!this.slug && this.title) {
    const base = this.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
    const suffix = Math.random().toString(36).slice(2, 7);
    this.slug = `${base}-${suffix}`;
  }
  if (!this.originalPrice || this.originalPrice < this.price) {
    this.originalPrice = Math.round(this.price * 1.45);
  }
  next();
});

export const Course = mongoose.model('Course', courseSchema);
