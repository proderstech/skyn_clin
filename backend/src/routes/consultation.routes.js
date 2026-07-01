const express = require('express');
const router = express.Router();
const consultationController = require('../controllers/consultation.controller');

/**
 * Consultation Routes
 */

// @route   POST /api/consultation
// @desc    Submit a new consultation lead
router.post('/', consultationController.submitConsultation);

// @route   GET /api/consultation
// @desc    Get all consultation leads (debug)
router.get('/', consultationController.getAllLeads);

module.exports = router;
