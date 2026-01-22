import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';

// Schema de validação para criação de usuário
const createUserSchema = z.object({
    email: z.string().email('Invalid email format'),
    name: z.string().min(2, 'Name must be at least 2 characters'),
    age: z.number().int().positive().optional().or(z.null()),
});

export const validateCreateUser = (
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    console.log('Validating request body:', req.body);

    try {
        // Parse e valida os dados
        const validatedData = createUserSchema.parse(req.body);
        console.log('Validation successful:', validatedData);

        // Se idade for null, converte para undefined
        if (validatedData.age === null) {
            validatedData.age = undefined;
        }

        // Substitui o body com os dados validados
        req.body = validatedData;
        next();
    } catch (error) {
        console.error('Validation error details:', error);

        if (error instanceof z.ZodError) {
            res.status(400).json({
                success: false,
                message: 'Validation error',
                errors: error.errors.map(err => ({
                    field: err.path.join('.'),
                    message: err.message,
                    code: err.code,
                })),
            });
        } else {
            res.status(400).json({
                success: false,
                message: 'Invalid request data',
                error: error instanceof Error ? error.message : 'Unknown error',
            });
        }
    }
};

// Middleware de logging melhorado
export const requestLogger = (
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    const start = Date.now();
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);

    // Log do body para POST/PUT
    if (req.method === 'POST' || req.method === 'PUT') {
        console.log('Request Body:', req.body);
    }

    res.on('finish', () => {
        const duration = Date.now() - start;
        console.log(`${req.method} ${req.path} - ${res.statusCode} - ${duration}ms`);
    });

    next();
};

// Middleware de tratamento de erros
export const errorHandler = (
    err: Error,
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    console.error('Unhandled Error:', err);
    console.error('Request URL:', req.url);
    console.error('Request Body:', req.body);

    res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: process.env.NODE_ENV === 'development' ? err.message : undefined,
    });
};