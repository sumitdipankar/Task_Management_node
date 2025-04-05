"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const errorHandler_1 = require("../../../utils/errorHandler");
const logger_1 = __importDefault(require("../../../utils/logger"));
const client_1 = require("@prisma/client");
class TaskController {
    constructor() {
        this.prisma = new client_1.PrismaClient();
    }
    static async index(request, response, next) {
        try {
            return response.json("index");
        }
        catch (error) {
            logger_1.default.error(`An error occurred while getting list of category: ${error.message}`);
            return (0, errorHandler_1.sendError)(response, error);
        }
    }
    static async store(request, response, next) {
        try {
            return response.json("index");
        }
        catch (error) {
            logger_1.default.error(`An error occurred while getting list of category: ${error.message}`);
            return (0, errorHandler_1.sendError)(response, error);
        }
    }
    static async show(request, response, next) {
        try {
            return response.json("index");
        }
        catch (error) {
            logger_1.default.error(`An error occurred while getting list of category: ${error.message}`);
            return (0, errorHandler_1.sendError)(response, error);
        }
    }
    static async update(request, response, next) {
        try {
            return response.json("index");
        }
        catch (error) {
            logger_1.default.error(`An error occurred while getting list of category: ${error.message}`);
            return (0, errorHandler_1.sendError)(response, error);
        }
    }
    static async destroy(request, response, next) {
        try {
            return response.json("index");
        }
        catch (error) {
            logger_1.default.error(`An error occurred while getting list of category: ${error.message}`);
            return (0, errorHandler_1.sendError)(response, error);
        }
    }
    static async changeStatus(request, response, next) {
        try {
            return response.json("index");
        }
        catch (error) {
            logger_1.default.error(`An error occurred while getting list of category: ${error.message}`);
            return (0, errorHandler_1.sendError)(response, error);
        }
    }
}
exports.default = TaskController;
