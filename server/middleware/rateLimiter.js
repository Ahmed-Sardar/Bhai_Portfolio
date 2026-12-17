import rateLimit from 'express-rate-limit';

export const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 8,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  handler: (req, res) => {
    res.status(429).json({
      success: false,
      message:
        'Too many messages were sent from this connection. Please wait a few minutes or email Saud directly at saud.sardar20689@gmail.com.',
    });
  },
});
