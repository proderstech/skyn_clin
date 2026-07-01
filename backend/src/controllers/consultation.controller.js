const Lead = require('../models/Lead');
const { sendConsultationNotification } = require('../utils/emailService');
const logger = require('../utils/logger');

/**
 * Handle Consultation Request
 * @route POST /api/consultation
 * @desc Create a new lead, log the entry, and send email notification
 */
exports.submitConsultation = async (req, res) => {
    try {
        const { name, email, phone, treatment, message } = req.body;

        // 1. Save Lead to Database
        const newLead = await Lead.create({
            name,
            email,
            phone,
            treatment,
            message
        });

        // 2. Log the customer entry properly
        logger.info(`New Consultation Request Created - Name: ${name}, Email: ${email}, Phone: ${phone}, Treatment: ${treatment}`);

        // 3. Send Email Notification asynchronously (does not block response)
        sendConsultationNotification(newLead);

        // 4. Send Success Response
        res.status(201).json({
            success: true,
            message: 'Consultation request submitted successfully.',
            data: newLead
        });

    } catch (error) {
        logger.error(`Consultation submission failed: ${error.message}`);
        res.status(500).json({
            success: false,
            message: 'Server error. Please try again later.',
            error: error.message
        });
    }
};

// New: Retrieve all leads for debugging
exports.getAllLeads = async (req, res) => {
  try {
    const leads = await Lead.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: leads.length, data: leads });
  } catch (error) {
    logger.error(`Failed to fetch leads: ${error.message}`);
    res.status(500).json({ success: false, message: 'Server error while fetching leads.' });
  }
};
