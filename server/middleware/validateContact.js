import { body, validationResult } from 'express-validator';

const hasNoNewlines = (value) => !/[\r\n]/.test(String(value));

export const contactValidationRules = [
  body('name')
    .exists({ values: 'falsy' })
    .withMessage('Please enter your name.')
    .bail()
    .isString()
    .withMessage('Name must be text.')
    .bail()
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters.')
    .bail()
    .custom(hasNoNewlines)
    .withMessage('Name must be on one line.'),
  body('email')
    .exists({ values: 'falsy' })
    .withMessage('Please enter your email address.')
    .bail()
    .isString()
    .withMessage('Email must be text.')
    .bail()
    .trim()
    .isLength({ max: 254 })
    .withMessage('Email address is too long.')
    .bail()
    .isEmail()
    .withMessage('Please enter a valid email address.')
    .bail()
    .custom(hasNoNewlines)
    .withMessage('Email must be on one line.')
    .toLowerCase(),
  body('phone')
    .optional({ values: 'falsy' })
    .isString()
    .withMessage('Phone number must be text.')
    .bail()
    .trim()
    .isLength({ max: 30 })
    .withMessage('Phone number is too long.')
    .bail()
    .matches(/^[0-9+()\-.\s]+$/)
    .withMessage('Please enter a valid phone number.')
    .bail()
    .custom(hasNoNewlines)
    .withMessage('Phone number must be on one line.'),
  body('subject')
    .optional({ values: 'falsy' })
    .isString()
    .withMessage('Subject must be text.')
    .bail()
    .trim()
    .isLength({ max: 150 })
    .withMessage('Subject must be 150 characters or fewer.')
    .bail()
    .custom(hasNoNewlines)
    .withMessage('Subject must be on one line.'),
  body('message')
    .exists({ values: 'falsy' })
    .withMessage('Please enter a message.')
    .bail()
    .isString()
    .withMessage('Message must be text.')
    .bail()
    .trim()
    .isLength({ min: 10, max: 3000 })
    .withMessage('Message must be between 10 and 3000 characters.'),
  body('website').optional({ values: 'falsy' }).isEmpty().withMessage('Invalid submission.'),
];

export function validateContact(req, res, next) {
  const result = validationResult(req);

  if (result.isEmpty()) {
    return next();
  }

  const errors = {};
  for (const error of result.array({ onlyFirstError: true })) {
    if (error.path !== 'website' && !errors[error.path]) {
      errors[error.path] = error.msg;
    }
  }

  if (Object.keys(errors).length === 0) {
    return res.status(400).json({ success: false, message: 'Invalid submission.' });
  }

  return res.status(422).json({
    success: false,
    message: 'Please review the highlighted fields and try again.',
    errors,
  });
}
