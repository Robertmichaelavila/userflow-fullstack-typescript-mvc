import prisma from '../config/database';
import { IUser, CreateUserDTO, UpdateUserDTO, User } from '../models/User';

export class UserService {
    async findAll(): Promise<User[]> {
        const users = await prisma.user.findMany({
            where: { isActive: true },
            orderBy: { createdAt: 'desc' },
        });
        console.log(`Found ${users.length} users in database`);
        return users.map(User.fromPrisma);
    }

    async findById(id: number): Promise<User | null> {
        const user = await prisma.user.findUnique({
            where: { id },
        });
        return user ? User.fromPrisma(user) : null;
    }

    async findByEmail(email: string): Promise<User | null> {
        const user = await prisma.user.findUnique({
            where: { email },
        });
        return user ? User.fromPrisma(user) : null;
    }

    async create(userData: CreateUserDTO): Promise<User> {
        console.log('UserService.create called with:', userData);

        // Verifica se email já existe
        const existingUser = await this.findByEmail(userData.email);
        if (existingUser) {
            throw new Error('User with this email already exists');
        }

        // Prepara os dados para o Prisma
        const prismaData: any = {
            email: userData.email,
            name: userData.name,
        };

        // Inclui age apenas se for definido e não for null
        if (userData.age !== undefined && userData.age !== null) {
            prismaData.age = userData.age;
        }

        console.log('Creating user with Prisma data:', prismaData);

        const user = await prisma.user.create({
            data: prismaData,
        });

        console.log('User created in database:', user);
        return User.fromPrisma(user);
    }

    async update(id: number, userData: UpdateUserDTO): Promise<User> {
        console.log('UserService.update called for ID:', id, 'with data:', userData);

        const prismaData: any = {};

        if (userData.email !== undefined) prismaData.email = userData.email;
        if (userData.name !== undefined) prismaData.name = userData.name;
        if (userData.isActive !== undefined) prismaData.isActive = userData.isActive;

        // Tratamento especial para age
        if (userData.age !== undefined) {
            prismaData.age = userData.age === null ? null : userData.age;
        }

        console.log('Updating user with Prisma data:', prismaData);

        const user = await prisma.user.update({
            where: { id },
            data: prismaData,
        });

        return User.fromPrisma(user);
    }

    async delete(id: number): Promise<User> {
        const user = await prisma.user.update({
            where: { id },
            data: { isActive: false },
        });
        return User.fromPrisma(user);
    }

    async hardDelete(id: number): Promise<User> {
        const user = await prisma.user.delete({
            where: { id },
        });
        return User.fromPrisma(user);
    }
}

export default new UserService();