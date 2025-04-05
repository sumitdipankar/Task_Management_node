import  express  from "express";
const AuthRouter = express.Router();
import AuthController from "./AuthController";

   AuthRouter.post('/register',AuthController.register);
   AuthRouter.post('/login', AuthController.login);

export default AuthRouter;