"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const TaskRouter = express_1.default.Router();
const TaskController_1 = __importDefault(require("./TaskController"));
const AuthMiddleware_1 = __importDefault(require("../../../middlewares/AuthMiddleware"));
const authMiddleware = new AuthMiddleware_1.default(process.env.JWT);
TaskRouter.get('/task', authMiddleware.authenticate.bind(authMiddleware), TaskController_1.default.index);
// TaskRouter.post('/task',authMiddleware.authenticate.bind(authMiddleware),TaskController.store);
// TaskRouter.get('/task/:id',authMiddleware.authenticate.bind(authMiddleware),TaskController.show);
// TaskRouter.put('/task/:id',authMiddleware.authenticate.bind(authMiddleware),TaskController.update);
// TaskRouter.delete('/task/:id',authMiddleware.authenticate.bind(authMiddleware),TaskController.destroy);
// TaskRouter.delete('/task/change-status/:id',authMiddleware.authenticate.bind(authMiddleware),TaskController.changeStatus);
exports.default = TaskRouter;
