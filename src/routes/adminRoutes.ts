import  express  from "express";
const AdminRouter = express.Router();
import AuthRouter from "../controllers/admin/auth/AuthRoute";
import UserRouter from "../controllers/admin/user/UserRoutes";
import CategoryRoute from "../controllers/admin/category/CategoryRoutes";
import TaskRouter from "../controllers/admin/task/TaskRoute";

AdminRouter.use('/auth',AuthRouter);
AdminRouter.use('/',UserRouter);
AdminRouter.use('/',CategoryRoute);
AdminRouter.use('/', TaskRouter);
export default AdminRouter;