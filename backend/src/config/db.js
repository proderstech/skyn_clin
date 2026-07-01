const mongoose = require('mongoose');
const logger = require('../utils/logger');

/**
 * Database Connection Setup
 * Configures and establishes the connection to MongoDB
 */
const connectDB = async () => {
    try {
        const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/skynclin';
        
        await mongoose.connect(MONGO_URI);
        
        logger.info('SkynClin Database Connected Successfully');
    } catch (error) {
        logger.error(`Database connection failed: ${error.message}`);
        // Exit process with failure
        process.exit(1);
    }
};

module.exports = connectDB;
