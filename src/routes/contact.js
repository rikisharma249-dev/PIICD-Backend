const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const nodemailer = require('nodemailer');

// In-memory storage for contacts (replace with database in production)
let contacts = [];

// Validation middleware
const contactValidation = [
  body('firstName').trim().notEmpty().withMessage('First name is required'),
  body('lastName').trim().notEmpty().withMessage('Last name is required'),
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
  body('phone').optional().trim(),
  body('message').trim().notEmpty().withMessage('Message is required')
];

// POST /api/contact - Submit contact form
router.post('/', contactValidation, async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array()
    });
  }

  const { firstName, lastName, email, phone, message } = req.body;

  const newContact = {
    id: Date.now().toString(),
    firstName,
    lastName,
    email,
    phone: phone || '',
    message,
    createdAt: new Date().toISOString(),
    status: 'pending'
  };

  contacts.push(newContact);

  try {
    // Create transporter
   const transporter = nodemailer.createTransport({
   service: "gmail",
  auth: {
    user: "muhammadtafoor123@gmail.com",
    pass: process.env.EMAIL_PASS,
  },
});

    // Send email
    await transporter.sendMail({
  from: `"PIICD Website" <muhammadtafoor123@gmail.com>`,
  to: "muhammadtafoor123@gmail.com",
  replyTo: email,
  subject: "New Contact Form Submission - PIICD",
  html: `
    <h3>New Contact Message</h3>
    <p><strong>Name:</strong> ${firstName} ${lastName}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Phone:</strong> ${phone || 'N/A'}</p>
    <p><strong>Message:</strong></p>
    <p>${message}</p>
    <hr/>
    <small>Submitted on: ${new Date().toLocaleString()}</small>
  `
});

  } catch (error) {
  console.error("FULL EMAIL ERROR:", error);
  return res.status(500).json({
    success: false,
    message: "Email failed",
    error: error.message
  });
}

  res.status(201).json({
    success: true,
    message: 'Thank you for contacting us! We will get back to you soon.',
    data: { id: newContact.id }
  });
});

// GET /api/contact - Get all contacts
router.get('/', (req, res) => {
  res.json({
    success: true,
    count: contacts.length,
    data: contacts
  });
});

// GET /api/contact/:id - Get single contact
router.get('/:id', (req, res) => {
  const contact = contacts.find(c => c.id === req.params.id);
  if (!contact) {
    return res.status(404).json({
      success: false,
      message: 'Contact not found'
    });
  }
  res.json({
    success: true,
    data: contact
  });
});

module.exports = router;