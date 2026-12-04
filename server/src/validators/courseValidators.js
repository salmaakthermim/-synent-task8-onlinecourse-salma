import { z } from 'zod';

export const courseBodySchema = z.object({
  title: z.string().trim().min(3, 'Course title must be at least 3 characters').max(140),
  subtitle: z.string().trim().max(220).optional().default(''),
  description: z.string().trim().min(20, 'Description must be at least 20 characters'),
  category: z.string().trim().min(2, 'Category is required').max(60),
  level: z.enum(['Beginner', 'Intermediate', 'Advanced']).default('Beginner'),
  price: z.coerce.number().min(0, 'Price cannot be negative').max(500000),
  originalPrice: z.coerce.number().min(0).max(500000).optional(),
  thumbnail: z.string().trim().optional().default(''),
  instructorName: z.string().trim().min(2).max(80).optional().default('Salma Akther Mim'),
  instructorRole: z.string().trim().max(100).optional().default('Senior Full-Stack Instructor'),
  duration: z.string().trim().max(40).optional().default('8h 30m'),
  highlights: z.array(z.string().trim()).optional().default([]),
  requirements: z.array(z.string().trim()).optional().default([]),
  isPublished: z.boolean().optional().default(true)
});

export const courseUpdateSchema = courseBodySchema.partial();

export const moduleBodySchema = z.object({
  title: z.string().trim().min(2, 'Module title is required').max(140),
  description: z.string().trim().max(400).optional().default(''),
  order: z.coerce.number().int().min(1).optional()
});

export const lessonBodySchema = z.object({
  title: z.string().trim().min(2, 'Lesson title is required').max(160),
  description: z.string().trim().max(1000).optional().default(''),
  videoUrl: z.string().trim().url('Please provide a valid video URL'),
  durationSeconds: z.coerce.number().int().min(1).optional().default(420),
  durationLabel: z.string().trim().max(20).optional().default('07:00'),
  order: z.coerce.number().int().min(1).optional(),
  isFreePreview: z.boolean().optional().default(false),
  resources: z
    .array(
      z.object({
        title: z.string().trim().min(1),
        url: z.string().trim().url()
      })
    )
    .optional()
    .default([])
});

export const verifyPaymentSchema = z.object({
  razorpay_order_id: z.string().trim().min(3, 'Order ID is required'),
  razorpay_payment_id: z.string().trim().min(3, 'Payment ID is required'),
  razorpay_signature: z.string().trim().min(10, 'Payment signature is required')
});

export const lessonProgressSchema = z.object({
  isCompleted: z.boolean().optional(),
  watchedSeconds: z.coerce.number().min(0).optional()
});
