"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const AdminRouter = express_1.default.Router();
const AuthRoute_1 = __importDefault(require("../controllers/admin/auth/AuthRoute"));
const UserRoutes_1 = __importDefault(require("../controllers/admin/user/UserRoutes"));
const CategoryRoutes_1 = __importDefault(require("../controllers/admin/category/CategoryRoutes"));
const TaskRoute_1 = __importDefault(require("../controllers/admin/task/TaskRoute"));
AdminRouter.use('/auth', AuthRoute_1.default);
AdminRouter.use('/', UserRoutes_1.default);
AdminRouter.use('/', CategoryRoutes_1.default);
AdminRouter.use('/', TaskRoute_1.default);
exports.default = AdminRouter;
