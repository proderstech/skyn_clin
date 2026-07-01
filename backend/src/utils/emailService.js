const nodemailer = require('nodemailer');
const logger = require('./logger');

/**
 * Setup Email Notification (Nodemailer)
 * Reusable service to send emails.
 */
const transporter = nodemailer.createTransport({
    service: process.env.EMAIL_SERVICE,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

/**
 * Sends a notification email to the admin for new consultation requests.
 * 
 * @param {Object} lead - The new lead object containing customer details.
 * @returns {Promise<void>}
 */
const sendConsultationNotification = async (lead) => {
    try {
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: process.env.ADMIN_EMAIL,
            subject: `New Consultation Request: ${lead.treatment} - ${lead.name}`,
            text: `
                New Lead Details:
                Name: ${lead.name}
                Email: ${lead.email}
                Phone: ${lead.phone}
                Treatment: ${lead.treatment}
                Message: ${lead.message || 'N/A'}
            `
        };

        const info = await transporter.sendMail(mailOptions);
        logger.info(`Notification email sent successfully: ${info.messageId}`);
    } catch (error) {
        logger.error(`Failed to send notification email: ${error.message}`);
    }
};

module.exports = {
    sendConsultationNotification
};
