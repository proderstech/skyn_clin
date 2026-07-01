const mongoose = require('mongoose');

/**
 * Lead Schema Definition
 * Represents a customer inquiry or consultation request from the website.
 */
const leadSchema = new mongoose.Schema({
    // Personal Details
    name: {
        type: String,
        required: [true, 'Name is required'],
        trim: true
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        trim: true,
        lowercase: true,
        match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please provide a valid email address']
    },
    phone: {
        type: String,
        required: [true, 'Phone number is required'],
        trim: true
    },
    
    // Consultation Details
    treatment: {
        type: String,
        required: [true, 'Treatment interest is required'],
        trim: true
    },
    message: {
        type: String,
        trim: true
    },

    // Internal Tracking Metadata
    status: {
        type: String,
        enum: ['New', 'Contacted', 'Consulted', 'Converted', 'Closed'],
        default: 'New'
    },
    source: {
        type: String,
        default: 'Website Form'
    }
}, {
    // Automatically manage createdAt and updatedAt fields
    timestamps: true
});

module.exports = mongoose.model('Lead', leadSchema);
