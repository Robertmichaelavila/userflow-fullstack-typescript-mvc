import { NextRequest, NextResponse } from 'next/server';
import { userService } from '@/services/api';

// GET /api/users - Listar usuários (proxy)
export async function GET() {
    try {
        const users = await userService.getUsers();
        return NextResponse.json({ users, total: users.length });
    } catch (error: any) {
        return NextResponse.json(
            { error: error.message },
            { status: 500 }
        );
    }
}

// POST /api/users - Criar usuário (proxy)
export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const user = await userService.createUser(body);
        return NextResponse.json(user);
    } catch (error: any) {
        return NextResponse.json(
            { error: error.message },
            { status: 400 }
        );
    }
}