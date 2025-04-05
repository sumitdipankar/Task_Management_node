"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const winston_1 = require("winston");
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
// Ensure logs directory exists
const logDirectory = path_1.default.join(__dirname, "../../logs");
if (!fs_1.default.existsSync(logDirectory)) {
    fs_1.default.mkdirSync(logDirectory, { recursive: true });
}
// Define log file paths
const errorLogFile = path_1.default.join(logDirectory, "error.log");
const combinedLogFile = path_1.default.join(logDirectory, "combined.log");
// Create Winston logger instance
const logger = (0, winston_1.createLogger)({
    level: "info", // Default log level
    format: winston_1.format.combine(winston_1.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }), winston_1.format.printf(({ level, message, timestamp }) => `[${timestamp}] ${level.toUpperCase()}: ${message}`)),
    transports: [
        new winston_1.transports.Console(), // Log to console
        new winston_1.transports.File({ filename: errorLogFile, level: "error" }), // Log errors to file
        new winston_1.transports.File({ filename: combinedLogFile }) // Log all messages to file
    ],
});
exports.default = logger;
