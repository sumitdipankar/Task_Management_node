"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const bcrypt_1 = __importDefault(require("bcrypt"));
const client_1 = require("@prisma/client");
const logger_1 = __importDefault(require("../../../utils/logger"));
const AuthValidation_1 = require("../../../validations/AuthValidation");
const errorHandler_1 = require("../../../utils/errorHandler");
const successHandler_1 = require("../../../utils/successHandler");
const database_1 = __importDefault(require("../../../config/database"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
class AuthController {
    constructor() {
        this.prisma = new client_1.PrismaClient();
    }
    static async register(request, response, next) {
        try {
            const payload = request.body;
            const validator = AuthValidation_1.registrationValidation.parse(payload);
            const salt = bcrypt_1.default.genSaltSync(10);
            payload.password = bcrypt_1.default.hashSync(payload.password, salt);
            payload.status = true;
            const user = await database_1.default.user.create({
                data: payload
            });
            (0, successHandler_1.sendSuccess)(response, "User registration successful", payload, 201);
        }
        catch (error) {
            logger_1.default.error(`An error occurred while registration: ${error.message}`);
            return (0, errorHandler_1.sendError)(response, error);
        }
    }
    static async login(request, response) {
        try {
            const payload = request.body;
            const validator = AuthValidation_1.loginValidation.parse(payload);
            const user = await database_1.default.user.findUnique({
                where: {
                    email: payload.email
                }
            });
            if (user) {
                if (!bcrypt_1.default.compareSync(payload.password, user.password)) {
                    return (0, errorHandler_1.sendError)(response, "Invalid Credential", 401);
                }
            }
            const userData = {
                id: user.id,
                name: user.name,
                email: user.email,
            };
            const token = jsonwebtoken_1.default.sign(userData, process.env.JWT_SECRET, {
                expiresIn: "60m"
            });
            (0, successHandler_1.sendSuccess)(response, "user login successfully", user, 200, token);
        }
        catch (error) {
            return (0, errorHandler_1.sendError)(response, error);
            logger_1.default.error(`An error occured while login: ${error.message}`);
        }
    }
}
exports.default = AuthController;
