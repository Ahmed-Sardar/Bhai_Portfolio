import { Router } from 'express';
import { contactLimiter } from '../middleware/rateLimiter.js';
import { contactValidationRules, validateContact } from '../middleware/validateContact.js';
import { submitContact } from '../controllers/contactController.js';

const router = Router();

router.post('/', contactLimiter, contactValidationRules, validateContact, submitContact);

export default router;
