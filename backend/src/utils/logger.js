const winston = require('winston');
const path = require('path');

// Define log format
const logFormat = winston.format.combine(
    winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    winston.format.printf(
        (info) => `${info.timestamp} [${info.level.toUpperCase()}]: ${info.message}`
    )
);

/**
 * Global Logger configuration using Winston.
 * Logs are output to the console and to a daily log file.
 */
const logger = winston.createLogger({
    level: 'info',
    format: logFormat,
    transports: [
        // Write all logs with level `info` and below to `customer-entries.log`
        new winston.transports.File({ 
            filename: path.join(__dirname, '../../logs/customer-entries.log'), 
            level: 'info' 
        }),
        // Write all logs with level `error` and below to `error.log`
        new winston.transports.File({ 
            filename: path.join(__dirname, '../../logs/error.log'), 
            level: 'error' 
        }),
    ],
});

// If we're not in production then log to the `console` as well
if (process.env.NODE_ENV !== 'production') {
    logger.add(new winston.transports.Console({
        format: winston.format.combine(
            winston.format.colorize(),
            logFormat
        )
    }));
}

module.exports = logger;
