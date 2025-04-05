"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const UserRouter = express_1.default.Router();
const UserController_1 = __importDefault(require("./UserController"));
const AuthMiddleware_1 = __importDefault(require("../../../middlewares/AuthMiddleware"));
const authMiddleware = new AuthMiddleware_1.default(process.env.JWT_SECRET);
UserRouter.get('/user', authMiddleware.authenticate.bind(authMiddleware), UserController_1.default.index);
UserRouter.get('/user/:id', authMiddleware.authenticate.bind(authMiddleware), UserController_1.default.show);
UserRouter.put('/user/:id', authMiddleware.authenticate.bind(authMiddleware), UserController_1.default.update);
UserRouter.delete('/user/:id', authMiddleware.authenticate.bind(authMiddleware), UserController_1.default.destroy);
UserRouter.get('/user/change-status/:id', authMiddleware.authenticate.bind(authMiddleware), UserController_1.default.changeStatus);
exports.default = UserRouter;
