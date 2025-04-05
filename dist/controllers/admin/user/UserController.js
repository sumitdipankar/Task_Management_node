"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const logger_1 = __importDefault(require("../../../utils/logger"));
const errorHandler_1 = require("../../../utils/errorHandler");
const successHandler_1 = require("../../../utils/successHandler");
const database_1 = __importDefault(require("../../../config/database"));
const bcrypt_1 = __importDefault(require("bcrypt"));
const UserValidation_1 = require("../../../validations/UserValidation");
class UserController {
    constructor() {
        this.prisma = new client_1.PrismaClient();
    }
    static async index(request, response, next) {
        try {
            const userData = await database_1.default.user.findMany();
            return (0, successHandler_1.sendSuccess)(response, "user list", userData, 200);
        }
        catch (error) {
            logger_1.default.error(`An error occurred while getting list of user: ${error.message}`);
            return (0, errorHandler_1.sendError)(response, error);
        }
    }
    static async store(request, response, next) {
        try {
        }
        catch (error) {
            logger_1.default.error(`An error occurred adding user: ${error.message}`);
            return (0, errorHandler_1.sendError)(response, error);
        }
    }
    static async show(request, response, next) {
        try {
            const id = parseInt(request.params.id);
            const userDetails = await database_1.default.user.findFirst({
                where: {
                    id: id
                }
            });
            return (0, successHandler_1.sendSuccess)(response, "user details", userDetails, 200);
        }
        catch (error) {
            logger_1.default.error(`An error occurred while getting user details: ${error.message}`);
            return (0, errorHandler_1.sendError)(response, error);
        }
    }
    static async update(request, response, next) {
        try {
            const id = parseInt(request.params.id);
            const payload = request.body;
            UserValidation_1.userValidation.parse(payload);
            const salt = bcrypt_1.default.genSaltSync(10);
            payload.password = bcrypt_1.default.hashSync(payload.password, salt);
            const updateUser = await database_1.default.user.update({
                where: { id: id },
                data: payload
            });
            return (0, successHandler_1.sendSuccess)(response, "User updated successfully", updateUser, 200);
        }
        catch (error) {
            logger_1.default.error(`An error occurred while updating user: ${error.message}`);
            return (0, errorHandler_1.sendError)(response, error);
        }
    }
    static async destroy(request, response, next) {
        try {
            const id = parseInt(request.params.id);
            const user = await database_1.default.user.findFirst({
                where: { id: id }
            });
            if (!user) {
                return (0, errorHandler_1.sendError)(response, "User not found", 404);
            }
            await database_1.default.user.delete({
                where: { id: id }
            });
            return (0, successHandler_1.sendSuccess)(response, "User deleted successfully", user, 200);
        }
        catch (error) {
            logger_1.default.error(`An error occurred while delete user: ${error.message}`);
            return (0, errorHandler_1.sendError)(response, error);
        }
    }
    static async changeStatus(request, response, next) {
        try {
            const id = parseInt(request.params.id);
            var status = null;
            const user = await database_1.default.user.findFirst({
                where: { id: id }
            });
            if (!user) {
                return (0, errorHandler_1.sendError)(response, "User not found", 404);
            }
            if (user.status == true) {
                status = false;
            }
            else {
                status = true;
            }
            const chagedStatus = await database_1.default.user.update({
                where: { id: id },
                data: { status: status }
            });
            return (0, successHandler_1.sendSuccess)(response, "User status has been changesd successfully", [], 200);
        }
        catch (error) {
            logger_1.default.error(`An error occurred while changing user status: ${error.message}`);
            return (0, errorHandler_1.sendError)(response, error);
        }
    }
}
exports.default = UserController;
