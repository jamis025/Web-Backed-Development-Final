import { body, validationResult } from 'express-validator';

export const registerRules = [
  body('firstName').trim().notEmpty().withMessage('First name is required.').escape(),
  body('lastName').trim().notEmpty().withMessage('Last name is required.').escape(),
  body('email').trim().isEmail().withMessage('Valid email is required.').normalizeEmail(),
  body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters.'),
];

export const reviewRules = [
  body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5.'),
  body('comment').trim().isLength({ min: 3, max: 1000 }).withMessage('Comment must be 3–1000 characters.').escape(),
];

export const contactRules = [
  body('senderName').trim().notEmpty().withMessage('Name is required.').escape(),
  body('senderEmail').trim().isEmail().withMessage('Valid email is required.').normalizeEmail(),
  body('subject').trim().notEmpty().withMessage('Subject is required.').escape(),
  body('message').trim().isLength({ min: 5 }).withMessage('Message is too short.').escape(),
];

export const serviceRules = [
  body('vehicleInfo').trim().notEmpty().withMessage('Vehicle year/make/model is required.').escape(),
  body('serviceType').trim().notEmpty().withMessage('Service type is required.').escape(),
  body('customerNotes').trim().escape(),
];

export const handleValidationErrors = (redirectFallback) => (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    req.session.error = errors.array().map((e) => e.msg).join(' ');
    return res.redirect(req.get('Referrer') || redirectFallback);
  }
  next();
};
export const validateRegistration = [
  ...registerRules,
  handleValidationErrors('/auth/register')
];

export const validateLogin = [
  body('email')
    .trim()
    .isEmail()
    .withMessage('Valid email is required.'),

  body('password')
    .notEmpty()
    .withMessage('Password is required.'),

  handleValidationErrors('/auth/login')
];
