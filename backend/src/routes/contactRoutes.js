import express from 'express';
import { submitContactForm, getAllInquiries } from '../controllers/contactController.js';
import { validateContact } from '../middleware/validateContact.js';

const router = express.Router();

router.post('/', validateContact, submitContactForm);
router.get('/', getAllInquiries);

export default router;
