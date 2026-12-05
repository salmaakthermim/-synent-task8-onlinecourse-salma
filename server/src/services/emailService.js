import nodemailer from 'nodemailer';
import { env } from '../config/env.js';

let cachedTransporter = null;
let isEtherealTransport = false;

const getTransporter = async () => {
  if (cachedTransporter) return cachedTransporter;

  if (env.smtp.host && env.smtp.user && env.smtp.pass) {
    cachedTransporter = nodemailer.createTransport({
      host: env.smtp.host,
      port: env.smtp.port,
      secure: env.smtp.port === 465,
      auth: {
        user: env.smtp.user,
        pass: env.smtp.pass
      }
    });
    return cachedTransporter;
  }

  try {
    const testAccount = await nodemailer.createTestAccount();
    cachedTransporter = nodemailer.createTransport({
      host: 'smtp.ethereal.email',
      port: 587,
      secure: false,
      auth: {
        user: testAccount.user,
        pass: testAccount.pass
      }
    });
    isEtherealTransport = true;
    console.log(`Ethereal dev email account initialized: ${testAccount.user}`);
    return cachedTransporter;
  } catch {
    // Fallback to JSON transport when running offline or in restricted network sandboxes
    cachedTransporter = nodemailer.createTransport({ jsonTransport: true });
    return cachedTransporter;
  }
};

const sendEmail = async ({ to, subject, html, text }) => {
  try {
    const transporter = await getTransporter();
    const info = await transporter.sendMail({
      from: env.smtp.from,
      to,
      subject,
      text,
      html
    });

    const previewUrl = isEtherealTransport ? nodemailer.getTestMessageUrl(info) : null;
    if (previewUrl) {
      console.log(`[Email Preview] ${subject} -> ${to}: ${previewUrl}`);
    } else if (env.nodeEnv !== 'production' && (!env.smtp.user || !env.smtp.host)) {
      console.log(`[Email Dev Log] ${subject} -> ${to}\n${text}`);
    }

    return { delivered: true, messageId: info.messageId, previewUrl };
  } catch (err) {
    console.error('Email dispatch warning:', err.message);
    if (env.nodeEnv !== 'production') {
      console.log(`[Email Fallback Log] ${subject} -> ${to}\n${text}`);
    }
    return { delivered: false, error: err.message };
  }
};

const wrapHtmlTemplate = (title, bodyHtml) => `
  <div style="font-family: 'Segoe UI', Arial, sans-serif; background:#f8fafc; padding:32px 16px; color:#0f172a;">
    <div style="max-width:560px; margin:0 auto; background:#ffffff; border:1px solid #e2e8f0; border-radius:16px; overflow:hidden;">
      <div style="background:linear-gradient(135deg,#4f46e5,#6366f1); padding:24px 28px; color:#ffffff;">
        <div style="font-size:13px; letter-spacing:0.08em; text-transform:uppercase; opacity:0.85;">SkillForge Online Course Platform</div>
        <h1 style="margin:6px 0 0; font-size:20px; font-weight:700;">${title}</h1>
      </div>
      <div style="padding:28px; font-size:15px; line-height:1.6; color:#334155;">
        ${bodyHtml}
      </div>
      <div style="padding:16px 28px; background:#f1f5f9; font-size:12px; color:#64748b; text-align:center;">
        SkillForge Learning Portal • Built for Synent Technologies Internship Task 8
      </div>
    </div>
  </div>
`;

export const sendVerificationEmail = async ({ to, name, verifyUrl }) => {
  const subject = 'Verify your SkillForge email address';
  const text = `Hi ${name},\n\nWelcome to SkillForge! Please verify your email address using this one-time link (valid for 24 hours):\n${verifyUrl}\n\nIf you did not create an account, you can safely ignore this email.`;
  const html = wrapHtmlTemplate(
    'Verify Your Email Address',
    `<p>Hi <strong>${name}</strong>,</p>
     <p>Welcome to <strong>SkillForge</strong>! Confirm your email address to secure your learner account.</p>
     <p style="margin:24px 0;">
       <a href="${verifyUrl}" style="display:inline-block; background:#4f46e5; color:#ffffff; text-decoration:none; padding:12px 24px; border-radius:10px; font-weight:600;">Verify Email Address</a>
     </p>
     <p style="font-size:13px; color:#64748b;">This one-time verification link expires in 24 hours. Or copy and paste: <br/>${verifyUrl}</p>`
  );

  return sendEmail({ to, subject, html, text });
};

export const sendPasswordResetEmail = async ({ to, name, resetUrl }) => {
  const subject = 'Reset your SkillForge password';
  const text = `Hi ${name},\n\nWe received a request to reset your password. Use this one-time link (valid for 30 minutes):\n${resetUrl}\n\nIf you did not request a reset, ignore this email.`;
  const html = wrapHtmlTemplate(
    'Password Reset Request',
    `<p>Hi <strong>${name}</strong>,</p>
     <p>Use the button below to set a new password for your SkillForge account.</p>
     <p style="margin:24px 0;">
       <a href="${resetUrl}" style="display:inline-block; background:#4f46e5; color:#ffffff; text-decoration:none; padding:12px 24px; border-radius:10px; font-weight:600;">Reset Password</a>
     </p>
     <p style="font-size:13px; color:#64748b;">This one-time reset link expires in 30 minutes. Link: <br/>${resetUrl}</p>`
  );

  return sendEmail({ to, subject, html, text });
};

export const sendEnrollmentConfirmationEmail = async ({
  to,
  name,
  courseTitle,
  amountPaidInr,
  orderId,
  courseUrl
}) => {
  const subject = `Enrollment Confirmed: ${courseTitle}`;
  const text = `Hi ${name},\n\nYour enrollment in "${courseTitle}" is now active!\nOrder ID: ${orderId}\nAmount Paid: INR ${amountPaidInr}\nStart learning: ${courseUrl}`;
  const html = wrapHtmlTemplate(
    'Enrollment Confirmed',
    `<p>Hi <strong>${name}</strong>,</p>
     <p>Your payment has been verified and your enrollment in <strong>${courseTitle}</strong> is now active!</p>
     <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:14px 16px; margin:16px 0; font-size:14px;">
       <div><strong>Course:</strong> ${courseTitle}</div>
       <div><strong>Order ID:</strong> ${orderId}</div>
       <div><strong>Amount Paid:</strong> ₹${amountPaidInr}</div>
     </div>
     <p style="margin:24px 0;">
       <a href="${courseUrl}" style="display:inline-block; background:#10b981; color:#ffffff; text-decoration:none; padding:12px 24px; border-radius:10px; font-weight:600;">Start Learning Now</a>
     </p>`
  );

  return sendEmail({ to, subject, html, text });
};

export const sendContactInquiryEmail = async ({ name, email, subject, message }) => {
  const targetInbox = env.smtp.user || 'support@skillforge.edu';
  const mailSubject = `[SkillForge Contact] ${subject}`;
  const text = `New contact message from ${name} (${email}):\n\nSubject: ${subject}\n\n${message}`;
  const html = wrapHtmlTemplate(
    'New Contact Inquiry',
    `<p><strong>From:</strong> ${name} (${email})</p>
     <p><strong>Topic:</strong> ${subject}</p>
     <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:16px; margin-top:14px; white-space:pre-line;">
       ${message}
     </div>`
  );

  return sendEmail({ to: targetInbox, subject: mailSubject, html, text });
};
