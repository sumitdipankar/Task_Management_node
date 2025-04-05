import  express  from "express";
const CategoryRoute = express.Router();
import AuthMiddleware from "../../../middlewares/AuthMiddleware";
import CategoryController from "./CategoryController";
const authMiddleware = new AuthMiddleware(process.env.JWT_SECRET);

CategoryRoute.get('/category',authMiddleware.authenticate.bind(authMiddleware), CategoryController.index);
CategoryRoute.post('/category',authMiddleware.authenticate.bind(authMiddleware), CategoryController.store);
CategoryRoute.get('/category/:id',authMiddleware.authenticate.bind(authMiddleware), CategoryController.show);
CategoryRoute.put('/category/:id',authMiddleware.authenticate.bind(authMiddleware), CategoryController.update);
CategoryRoute.delete('/category/:id',authMiddleware.authenticate.bind(authMiddleware), CategoryController.index);
CategoryRoute.get('/category/change-status/:id',authMiddleware.authenticate.bind(authMiddleware), CategoryController.index);

export default CategoryRoute;


