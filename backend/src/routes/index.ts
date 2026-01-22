import { Router } from 'express';
import userRoutes from './user.routes';

const router = Router();

// Rota para /api (raiz da API)
router.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Welcome to MVC Backend API',
        version: '1.0.0',
        endpoints: {
            users: '/api/users',
            health: '/api/health',
            docs: 'Available endpoints:',
            operations: [
                'GET    /api/users',
                'GET    /api/users/:id',
                'POST   /api/users',
                'PUT    /api/users/:id',
                'DELETE /api/users/:id',
            ],
        },
    });
});

// Usa as rotas de usuários
router.use('/users', userRoutes);

// Rota de health check
router.get('/health', (req, res) => {
    res.status(200).json({
        status: 'OK',
        timestamp: new Date().toISOString(),
        service: 'MVC Backend API',
        uptime: process.uptime(),
    });
});

export default router;