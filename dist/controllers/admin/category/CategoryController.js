"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const errorHandler_1 = require("../../../utils/errorHandler");
const successHandler_1 = require("../../../utils/successHandler");
const logger_1 = __importDefault(require("../../../utils/logger"));
const client_1 = require("@prisma/client");
const database_1 = __importDefault(require("../../../config/database"));
const CategoryValidation_1 = require("../../../validations/CategoryValidation");
class CategoryController {
    constructor() {
        this.prisma = new client_1.PrismaClient();
    }
    static async index(request, response, next) {
        try {
            const category = await database_1.default.category.findMany({
                include: {
                    user: true
                }
            });
            return (0, successHandler_1.sendSuccess)(response, "Category list", category, 200);
        }
        catch (error) {
            logger_1.default.error(`An error occurred while getting list of category: ${error.message}`);
            return (0, errorHandler_1.sendError)(response, error);
        }
    }
    static async store(request, response, next) {
        try {
            const payload = request.body;
            const validator = CategoryValidation_1.storeCategoryValidation.parse(payload);
            await (0, CategoryValidation_1.validateUserId)(payload.user_id);
            const category = await database_1.default.category.create({
                data: payload
            });
            return (0, successHandler_1.sendSuccess)(response, "Category created successfully", category, 201);
        }
        catch (error) {
            logger_1.default.error(`An error occurred while changing user status: ${error.message}`);
            return (0, errorHandler_1.sendError)(response, error);
        }
    }
    static async show(request, response, next) {
        try {
            const id = parseInt(request.params.id);
            const categoryDetail = await database_1.default.category.findFirst({
                where: { id: id },
                include: { user: true }
            });
            return (0, successHandler_1.sendSuccess)(response, "category details", categoryDetail, 200);
        }
        catch (error) {
            logger_1.default.error(`An error occurred while getting category details: ${error.message}`);
            return (0, errorHandler_1.sendError)(response, error);
        }
    }
    static async update(request, response, next) {
        try {
            const id = parseInt(request.params.id);
            const payload = request.body;
            CategoryValidation_1.storeCategoryValidation.parse(payload);
            await (0, CategoryValidation_1.validateUserId)(payload.user_id);
            const category = await database_1.default.category.findFirst({ where: { id: id } });
            if (!category) {
                return (0, errorHandler_1.sendError)(response, "Category not found", 404);
            }
            await database_1.default.category.update({
                where: { id: id },
                data: payload
            });
            return (0, successHandler_1.sendSuccess)(response, "Category updated successfully", [], 200);
        }
        catch (error) {
            logger_1.default.error(`An error occurred while updating category: ${error.message}`);
            return (0, errorHandler_1.sendError)(response, error);
        }
    }
    static async destroy(request, response, next) {
        try {
            const id = parseInt(request.params.id);
            const category = await database_1.default.category.findFirst({
                where: { id: id }
            });
            if (!category) {
                return (0, errorHandler_1.sendError)(response, "category not found", 404);
            }
            await database_1.default.category.delete({
                where: { id: id }
            });
            return (0, successHandler_1.sendSuccess)(response, "Category deleted successfully", [], 200);
        }
        catch (error) {
            logger_1.default.error(`An error occurred while deleting category: ${error.message}`);
            return (0, errorHandler_1.sendError)(response, error);
        }
    }
    static async changeStatus(request, response, next) {
        try {
            var status = null;
            const id = parseInt(request.params.id);
            const category = await database_1.default.category.findFirst({
                where: { id: id }
            });
            if (!category) {
                return (0, errorHandler_1.sendError)(response, "category not found", 404);
            }
            if (category.status == true) {
                status = false;
            }
            else {
                status = true;
            }
            await database_1.default.category.update({
                where: { id: id },
                data: { status: status }
            });
            return (0, successHandler_1.sendSuccess)(response, "category status has been changes", [], 200);
        }
        catch (error) {
            logger_1.default.error(`An error occurred while changing category status: ${error.message}`);
            return (0, errorHandler_1.sendError)(response, error);
        }
    }
}
exports.default = CategoryController;
