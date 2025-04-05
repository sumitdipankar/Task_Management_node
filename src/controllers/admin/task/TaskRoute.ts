import exppress from 'express';
const TaskRouter = exppress.Router();
import TaskController from './TaskController';
import AuthMiddleware from '../../../middlewares/AuthMiddleware';
const authMiddleware = new AuthMiddleware(process.env.JWT);

TaskRouter.get('/task',authMiddleware.authenticate.bind(authMiddleware),TaskController.index);
// TaskRouter.post('/task',authMiddleware.authenticate.bind(authMiddleware),TaskController.store);
// TaskRouter.get('/task/:id',authMiddleware.authenticate.bind(authMiddleware),TaskController.show);
// TaskRouter.put('/task/:id',authMiddleware.authenticate.bind(authMiddleware),TaskController.update);
// TaskRouter.delete('/task/:id',authMiddleware.authenticate.bind(authMiddleware),TaskController.destroy);
// TaskRouter.delete('/task/change-status/:id',authMiddleware.authenticate.bind(authMiddleware),TaskController.changeStatus);

export default TaskRouter;