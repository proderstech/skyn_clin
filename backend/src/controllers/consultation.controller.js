const Lead = require('../models/Lead');
const nodemailer = require('nodemailer');

/**
 * Handle Consultation Request
 * @route POST /api/consultation
 * @desc Create a new lead and send email notification
 */
exports.submitConsultation = async (req, res) => {
    try {
        const { name, email, phone, treatment, message } = req.body;

        console.log(`[CONSULTATION] New request received from ${name} (${email}) for ${treatment}`);

        // 1. Save Lead to Database
        const newLead = await Lead.create({
            name,
            email,
            phone,
            treatment,
            message
        });

        // 2. Setup Email Notification (Nodemailer)
        // Note: Real credentials should be in .env
        const transporter = nodemailer.createTransport({
            service: process.env.EMAIL_SERVICE,
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        });

        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: process.env.ADMIN_EMAIL,
            subject: `New Consultation Request: ${treatment} - ${name}`,
            text: `
                New Lead Details:
                Name: ${name}
                Email: ${email}
                Phone: ${phone}
                Treatment: ${treatment}
                Message: ${message}
            `
        };

        // Send email (async)
        transporter.sendMail(mailOptions, (error, info) => {
            if (error) {
                console.error('[ERROR] Failed to send notification email:', error);
            } else {
                console.log('[SUCCESS] Notification email sent:', info.response);
            }
        });

        res.status(201).json({
            success: true,
            message: 'Consultation request submitted successfully.',
            data: newLead
        });

    } catch (error) {
        console.error('[ERROR] Consultation submission failed:', error.message);
        res.status(500).json({
            success: false,
            message: 'Server error. Please try again later.',
            error: error.message
        });
    }
};
