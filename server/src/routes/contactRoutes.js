import { Router } from 'express';
import { z } from 'zod';
import { sendContactInquiryEmail } from '../services/emailService.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = Router();

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name').max(80),
  email: z.string().trim().email('Please provide a valid email address'),
  subject: z.string().trim().min(3, 'Please enter a subject').max(140),
  message: z.string().trim().min(10, 'Message must be at least 10 characters').max(2000)
});

router.post(
  '/',
  asyncHandler(async (req, res) => {
    const payload = contactSchema.parse(req.body);
    await sendContactInquiryEmail(payload);

    res.status(201).json({
      success: true,
      message: 'Thanks for reaching out! Your message has been sent to our team.'
    });
  })
);

export default router;
