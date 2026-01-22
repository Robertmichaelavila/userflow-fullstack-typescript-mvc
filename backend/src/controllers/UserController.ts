import { Request, Response } from 'express';
import userService from '../services/UserService';
import { CreateUserDTO, UpdateUserDTO } from '../models/User';

export class UserController {
    async getAllUsers(req: Request, res: Response): Promise<void> {
        try {
            console.log('Fetching all users...');
            const users = await userService.findAll();
            console.log(`Found ${users.length} users`);
            res.status(200).json({
                success: true,
                data: users,
                message: 'Users retrieved successfully',
            });
        } catch (error) {
            console.error('Error in getAllUsers:', error);
            res.status(500).json({
                success: false,
                message: 'Error retrieving users',
                error: error instanceof Error ? error.message : 'Unknown error',
            });
        }
    }

    async getUserById(req: Request, res: Response): Promise<void> {
        try {
            const id = parseInt(req.params.id);
            console.log(`Fetching user with ID: ${id}`);

            if (isNaN(id)) {
                res.status(400).json({
                    success: false,
                    message: 'Invalid user ID',
                });
                return;
            }

            const user = await userService.findById(id);

            if (!user) {
                res.status(404).json({
                    success: false,
                    message: 'User not found',
                });
                return;
            }

            res.status(200).json({
                success: true,
                data: user,
                message: 'User retrieved successfully',
            });
        } catch (error) {
            console.error('Error in getUserById:', error);
            res.status(500).json({
                success: false,
                message: 'Error retrieving user',
                error: error instanceof Error ? error.message : 'Unknown error',
            });
        }
    }

    async createUser(req: Request, res: Response): Promise<void> {
        try {
            console.log('Creating user with data:', req.body);

            // Garante que os dados estejam no formato correto
            const userData: CreateUserDTO = {
                email: req.body.email.trim(),
                name: req.body.name.trim(),
                age: req.body.age ? parseInt(req.body.age) : undefined,
            };

            console.log('Processed user data:', userData);

            const user = await userService.create(userData);

            console.log('User created successfully:', user);
            res.status(201).json({
                success: true,
                data: user,
                message: 'User created successfully',
            });
        } catch (error: any) {
            console.error('Error in createUser:', error);
            res.status(400).json({
                success: false,
                message: 'Error creating user',
                error: error.message || 'Unknown error',
                details: process.env.NODE_ENV === 'development' ? error.stack : undefined,
            });
        }
    }

    async updateUser(req: Request, res: Response): Promise<void> {
        try {
            const id = parseInt(req.params.id);
            console.log(`Updating user ${id} with data:`, req.body);

            if (isNaN(id)) {
                res.status(400).json({
                    success: false,
                    message: 'Invalid user ID',
                });
                return;
            }

            const updateData: UpdateUserDTO = {};

            // Apenas inclui campos que foram fornecidos
            if (req.body.email !== undefined) updateData.email = req.body.email.trim();
            if (req.body.name !== undefined) updateData.name = req.body.name.trim();
            if (req.body.age !== undefined) {
                updateData.age = req.body.age ? parseInt(req.body.age) : undefined;
            }
            if (req.body.isActive !== undefined) updateData.isActive = req.body.isActive;

            console.log('Processed update data:', updateData);

            const user = await userService.update(id, updateData);

            res.status(200).json({
                success: true,
                data: user,
                message: 'User updated successfully',
            });
        } catch (error: any) {
            console.error('Error in updateUser:', error);
            res.status(400).json({
                success: false,
                message: 'Error updating user',
                error: error.message || 'Unknown error',
            });
        }
    }

    async deleteUser(req: Request, res: Response): Promise<void> {
        try {
            const id = parseInt(req.params.id);
            console.log(`Deleting user ${id}`);

            if (isNaN(id)) {
                res.status(400).json({
                    success: false,
                    message: 'Invalid user ID',
                });
                return;
            }

            const user = await userService.delete(id);

            res.status(200).json({
                success: true,
                data: user,
                message: 'User deleted successfully',
            });
        } catch (error: any) {
            console.error('Error in deleteUser:', error);
            res.status(400).json({
                success: false,
                message: 'Error deleting user',
                error: error.message || 'Unknown error',
            });
        }
    }
}

export default new UserController();