import { isDbConnected } from '../config/database.js';
import { Contact } from '../models/Contact.js';
import { mockContacts } from '../data/mockDb.js';

export async function submitContactForm(req, res, next) {
  try {
    const { name, email, phone, inquiryType, subject, message } = req.body;

    if (isDbConnected()) {
      const newContact = await Contact.create({
        name,
        email,
        phone,
        inquiryType: inquiryType || 'General',
        subject: subject || '',
        message,
      });

      return res.status(201).json({
        success: true,
        data: {
          id: newContact._id,
          message: 'Thank you! Your message has been safely received by our concierge.',
        },
        source: 'database',
      });
    }

    // In-memory fallback
    const mockEntry = {
      id: `inquiry-${Date.now()}`,
      name,
      email,
      phone,
      inquiryType: inquiryType || 'General',
      subject: subject || '',
      message,
      createdAt: new Date().toISOString(),
    };
    mockContacts.push(mockEntry);

    return res.status(201).json({
      success: true,
      data: {
        id: mockEntry.id,
        message: 'Thank you! Your message has been received by our concierge (in-memory mode).',
      },
      source: 'in-memory-fallback',
    });
  } catch (error) {
    next(error);
  }
}

export async function getAllInquiries(req, res, next) {
  try {
    if (isDbConnected()) {
      const items = await Contact.find({}).sort({ createdAt: -1 });
      return res.status(200).json({ success: true, data: items, source: 'database' });
    }

    return res.status(200).json({ success: true, data: mockContacts, source: 'in-memory-fallback' });
  } catch (error) {
    next(error);
  }
}
