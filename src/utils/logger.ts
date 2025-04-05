import { createLogger, format, transports } from "winston";
import fs from "fs";
import path from "path";

// Ensure logs directory exists
const logDirectory = path.join(__dirname, "../../logs");
if (!fs.existsSync(logDirectory)) {
    fs.mkdirSync(logDirectory, { recursive: true });
}

// Define log file paths
const errorLogFile = path.join(logDirectory, "error.log");
const combinedLogFile = path.join(logDirectory, "combined.log");

// Create Winston logger instance
const logger = createLogger({
    level: "info", // Default log level
    format: format.combine(
        format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
        format.printf(({ level, message, timestamp }) => `[${timestamp}] ${level.toUpperCase()}: ${message}`)
    ),
    transports: [
        new transports.Console(), // Log to console
        new transports.File({ filename: errorLogFile, level: "error" }), // Log errors to file
        new transports.File({ filename: combinedLogFile }) // Log all messages to file
    ],
});

export default logger;
