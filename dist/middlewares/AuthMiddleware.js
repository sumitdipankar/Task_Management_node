"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
class AuthMiddleware {
    constructor(jwtSecret) {
        this.jwtSecret = jwtSecret;
    }
    authenticate(request, response, next) {
        const authHeader = request.headers.authorization;
        if (!authHeader) {
            return response.status(401).json({
                success: false,
                status: 401,
                message: "Unauthorized",
            });
        }
        const token = authHeader.split(" ")[1];
        jsonwebtoken_1.default.verify(token, this.jwtSecret, (error, userData) => {
            if (error) {
                return response.status(401).json({
                    success: false,
                    status: 401,
                    message: "Unauthorized",
                });
            }
            request.userData = userData;
            next();
        });
    }
}
exports.default = AuthMiddleware;
