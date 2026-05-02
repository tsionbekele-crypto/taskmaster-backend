import { Router } from 'express';
import * as TaskController from '../controllers/taskController';
import { authMiddleware } from '../middlewares/authMiddleware';

const router = Router();

router.use(authMiddleware);

router.get('/', TaskController.getTasks);
router.post('/', TaskController.createTaskHandler);
router.put('/:id', TaskController.updateTaskHandler);
router.delete('/:id', TaskController.deleteTaskHandler);

export default router;
