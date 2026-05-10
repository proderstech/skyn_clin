const mongoose = require('mongoose');

/**
 * Lead Model
 * Stores consultation requests from the website.
 */
const leadSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is required'],
        trim: true
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        trim: true,
        lowercase: true
    },
    phone: {
        type: String,
        required: [true, 'Phone number is required'],
        trim: true
    },
    treatment: {
        type: String,
        required: [true, 'Treatment interest is required'],
        trim: true
    },
    message: {
        type: String,
        trim: true
    },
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
    timestamps: true
});

module.exports = mongoose.model('Lead', leadSchema);
