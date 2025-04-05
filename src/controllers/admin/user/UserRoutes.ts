import express from 'express';
const UserRouter = express.Router();
import UserController from './UserController';
import AuthMiddleware from "../../../middlewares/AuthMiddleware"
const authMiddleware = new AuthMiddleware(process.env.JWT_SECRET); 

UserRouter.get('/user', authMiddleware.authenticate.bind(authMiddleware), UserController.index);
UserRouter.get('/user/:id', authMiddleware.authenticate.bind(authMiddleware), UserController.show);
UserRouter.put('/user/:id', authMiddleware.authenticate.bind(authMiddleware), UserController.update);
UserRouter.delete('/user/:id', authMiddleware.authenticate.bind(authMiddleware), UserController.destroy);
UserRouter.get('/user/change-status/:id', authMiddleware.authenticate.bind(authMiddleware), UserController.changeStatus);

export default UserRouter;