import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      minlength: 2,
      maxlength: 80
    },
    email: {
      type: String,
      required: [true, 'Email address is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address']
    },
    password: {
      type: String,
      minlength: 6,
      select: false
    },
    role: {
      type: String,
      enum: ['student', 'admin'],
      default: 'student'
    },
    isEmailVerified: {
      type: Boolean,
      default: false
    },
    avatar: {
      type: String,
      default: ''
    },
    bio: {
      type: String,
      maxlength: 300,
      default: ''
    },
    phone: {
      type: String,
      maxlength: 30,
      default: ''
    },
    authProvider: {
      type: String,
      enum: ['local', 'firebase'],
      default: 'local'
    },
    firebaseUid: {
      type: String,
      sparse: true,
      index: true
    }
  },
  {
    timestamps: true,
    collection: 'users'
  }
);

userSchema.pre('save', async function hashPasswordIfModified(next) {
  if (!this.isModified('password') || !this.password) {
    return next();
  }
  this.password = await bcrypt.hash(this.password, 12);
  return next();
});

userSchema.methods.comparePassword = async function comparePassword(candidatePassword) {
  if (!this.password) return false;
  return bcrypt.compare(candidatePassword, this.password);
};

userSchema.methods.toSafeObject = function toSafeObject() {
  return {
    id: this._id,
    name: this.name,
    email: this.email,
    role: this.role,
    isEmailVerified: this.isEmailVerified,
    avatar: this.avatar,
    bio: this.bio,
    phone: this.phone,
    authProvider: this.authProvider,
    createdAt: this.createdAt
  };
};

export const User = mongoose.model('User', userSchema);
