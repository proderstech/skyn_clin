require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const consultationRoutes = require('./src/routes/consultation.routes');

const app = express();

// Middleware
app.use(helmet()); // Security headers
app.use(cors()); // Enable CORS
app.use(express.json()); // Body parser
app.use(morgan('dev')); // Logging

// Routes
app.use('/api/consultation', consultationRoutes);

// Health Check
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK', message: 'SkynClin API is running' });
});

// Database Connection
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/skynclin';

mongoose.connect(MONGO_URI)
    .then(() => {
        console.log('--- SkynClin Database Connected ---');
        app.listen(PORT, () => {
            console.log(`--- SkynClin Server Running on Port ${PORT} ---`);
        });
    })
    .catch(err => {
        console.error('Database connection error:', err);
    });
