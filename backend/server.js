require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const connectDB = require('./src/config/db');
const logger = require('./src/utils/logger');
const consultationRoutes = require('./src/routes/consultation.routes');

const app = express();

// ==========================================
// Middlewares
// ==========================================
app.use(helmet()); // Security headers
// Configure CORS to allow requests from the frontend
const corsOptions = {
    origin: [
        'http://localhost:5173', // Vite dev server
        'http://localhost:3000', // fallback
    ],
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true
};
app.use(cors(corsOptions)); // Enable CORS for cross-origin requests
app.use(express.json()); // Parse incoming JSON payloads

// Error handling for malformed JSON
app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        logger.error(`Bad JSON: ${err.message}`);
        return res.status(400).json({ status: 'Error', message: 'Invalid JSON payload' });
    }
    next();
});

// Use morgan for HTTP request logging, passing stream to winston
app.use(morgan('combined', { stream: { write: message => logger.info(message.trim()) } }));

// Log the incoming request payload for debugging/auditing
app.use((req, res, next) => {
    if (req.method === 'POST' || req.method === 'PUT') {
        logger.info(`Request payload: ${JSON.stringify(req.body)}`);
    }
    next();
});

// ==========================================
// Routes
// ==========================================
app.use('/api/consultation', consultationRoutes);

// Health Check Route
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK', message: 'SkynClin API is running smoothly' });
});

// ==========================================
// Database Connection & Server Initialization
// ==========================================
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB().then(() => {
    // Start Server
    app.listen(PORT, () => {
        logger.info(`SkynClin Server Running on Port ${PORT}`);
    });
});
