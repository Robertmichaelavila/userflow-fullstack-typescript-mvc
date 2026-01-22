import express from 'express';
import routes from './routes';
import { requestLogger, errorHandler } from './middleware/validation';

const app = express();

// Middleware globais
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(requestLogger);

// CORS configuration
app.use((req, res, next) => {
    const allowedOrigins = ['http://localhost:3001', 'http://localhost:3000'];
    const origin = req.headers.origin;

    if (origin && allowedOrigins.includes(origin)) {
        res.setHeader('Access-Control-Allow-Origin', origin);
    }

    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, x-api-key, Authorization');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH, OPTIONS');
    res.header('Access-Control-Allow-Credentials', 'true');

    if (req.method === 'OPTIONS') {
        return res.sendStatus(200);
    }

    next();
});

// Rota raiz (/) - Redireciona para /api
app.get('/', (req, res) => {
    res.redirect('/api');
});

// Rotas da API
app.use('/api', routes);

// Rota 404 - Para rotas não encontradas
app.use('*', (req, res) => {
    const requestedUrl = req.originalUrl;
    console.log(`Route not found: ${requestedUrl}`);

    res.status(404).json({
        success: false,
        message: `Route ${requestedUrl} not found`,
        availableRoutes: {
            api: 'GET /api',
            users: {
                getAll: 'GET /api/users',
                getOne: 'GET /api/users/:id',
                create: 'POST /api/users',
                update: 'PUT /api/users/:id',
                delete: 'DELETE /api/users/:id',
            },
            health: 'GET /api/health',
        },
    });
});

// Handler de erros
app.use(errorHandler);

export default app;