const express = require('express');
const router = express.Router();
const { sendContactEmail } = require('../config/email');

// @route   POST /api/contact
// @desc    Send contact form email
// @access  Public
router.post('/', async (req, res) => {
  try {
    const { name, email, message } = req.body;
    
    console.log('📬 Contact form submission received:', { name, email });
    
    // Validation
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please provide name, email, and message'
      });
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address'
      });
    }
    
    // Validate message length
    if (message.trim().length < 10) {
      return res.status(400).json({
        success: false,
        message: 'Message must be at least 10 characters long'
      });
    }
    
    // Send email
    const result = await sendContactEmail(name, email, message);
    
    if (result.success) {
      console.log('✅ Contact email sent successfully');
      return res.status(200).json({
        success: true,
        message: 'Thank you for your message! We will get back to you soon.'
      });
    } else {
      console.error('❌ Email sending failed:', result.error);
      
      // Check if it's a configuration error
      if (result.error.includes('configuration') || result.error.includes('Missing credentials')) {
        return res.status(500).json({
          success: false,
          message: 'Email service is not configured. Please contact the administrator.'
        });
      }
      
      // Return specific error for authentication issues
      if (result.error.includes('Invalid login') || result.error.includes('authentication')) {
        return res.status(500).json({
          success: false,
          message: 'Email authentication failed. Please contact the administrator.'
        });
      }
      
      // Generic error
      return res.status(500).json({
        success: false,
        message: 'Failed to send email. Please try again later or contact us directly at jyothigundemeda@gmail.com'
      });
    }
    
  } catch (error) {
    console.error('❌ Contact form error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error. Please try again later.'
    });
  }
});

module.exports = router;