import { Router } from 'express';
import * as AuthController from '../controllers/authController';
import { authMiddleware } from '../middlewares/authMiddleware';
import { roleMiddleware } from '../middlewares/roleMiddleware';

const router = Router();

router.post('/register', AuthController.register);
router.post('/login', AuthController.login);
router.get('/users', authMiddleware, roleMiddleware('admin'), AuthController.getAllUsers);
router.put('/promote/:userId', authMiddleware, roleMiddleware('admin'), AuthController.promoteUser);

export default router;
