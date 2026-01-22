export const API_CONFIG = {
    BASE_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api',
    API_KEY: process.env.NEXT_PUBLIC_API_KEY || 'secret-key',
    HEADERS: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.NEXT_PUBLIC_API_KEY || 'secret-key',
    },
} as const;