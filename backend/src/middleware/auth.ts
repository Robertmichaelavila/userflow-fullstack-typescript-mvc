import { Request, Response, NextFunction } from 'express';

// Middleware de autenticação simples (exemplo didático)
export const authenticate = (
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    const apiKey = req.headers['x-api-key'];

    if (!apiKey || apiKey !== 'secret-key') {
        res.status(401).json({
            success: false,
            message: 'Unauthorized: Invalid API key',
        });
        return;
    }

    next();
};