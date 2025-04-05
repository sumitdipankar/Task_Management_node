"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const CategoryRoute = express_1.default.Router();
const AuthMiddleware_1 = __importDefault(require("../../../middlewares/AuthMiddleware"));
const CategoryController_1 = __importDefault(require("./CategoryController"));
const authMiddleware = new AuthMiddleware_1.default(process.env.JWT_SECRET);
CategoryRoute.get('/category', authMiddleware.authenticate.bind(authMiddleware), CategoryController_1.default.index);
CategoryRoute.post('/category', authMiddleware.authenticate.bind(authMiddleware), CategoryController_1.default.store);
CategoryRoute.get('/category/:id', authMiddleware.authenticate.bind(authMiddleware), CategoryController_1.default.show);
CategoryRoute.put('/category/:id', authMiddleware.authenticate.bind(authMiddleware), CategoryController_1.default.update);
CategoryRoute.delete('/category/:id', authMiddleware.authenticate.bind(authMiddleware), CategoryController_1.default.index);
CategoryRoute.get('/category/change-status/:id', authMiddleware.authenticate.bind(authMiddleware), CategoryController_1.default.index);
exports.default = CategoryRoute;
