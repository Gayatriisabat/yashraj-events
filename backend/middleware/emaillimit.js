import rateLimit from 'express-rate-limit';

export const emailLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 3, 
  message: {
    success: false,
    message: 'Too many emails sent. Please try again after 15 minutes.',
  },
});
