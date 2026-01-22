import { Router } from 'express';
import userController from '../controllers/UserController';
import { validateCreateUser } from '../middleware/validation';
import { authenticate } from '../middleware/auth';

const router = Router();

// Aplica autenticação em todas as rotas
router.use(authenticate);

router.get('/', userController.getAllUsers);
router.get('/:id', userController.getUserById);
router.post('/', validateCreateUser, userController.createUser);
router.put('/:id', userController.updateUser);
router.delete('/:id', userController.deleteUser);

export default router;