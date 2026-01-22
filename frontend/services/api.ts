import axios, { AxiosError } from 'axios';
import { API_CONFIG } from '@/utils/constants';
import { ApiResponse, User, CreateUserDTO, UpdateUserDTO } from '@/types/user';

const api = axios.create({
    baseURL: API_CONFIG.BASE_URL,
    headers: API_CONFIG.HEADERS,
});

// Interceptor para tratamento de erros
api.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => {
        if (error.response) {
            console.error('API Error:', error.response.data);
        }
        return Promise.reject(error);
    }
);

export const userService = {
    // Listar todos os usuários
    async getUsers(): Promise<User[]> {
        const response = await api.get<ApiResponse<User[]>>('/users');
        return response.data.data || [];
    },

    // Buscar usuário por ID
    async getUser(id: number): Promise<User | null> {
        try {
            const response = await api.get<ApiResponse<User>>(`/users/${id}`);
            return response.data.data || null;
        } catch (error) {
            console.error('Error fetching user:', error);
            return null;
        }
    },

    // Criar usuário
    async createUser(data: CreateUserDTO): Promise<User> {
        const response = await api.post<ApiResponse<User>>('/users', data);
        if (!response.data.success) {
            throw new Error(response.data.message);
        }
        return response.data.data!;
    },

    // Atualizar usuário
    async updateUser(id: number, data: UpdateUserDTO): Promise<User> {
        const response = await api.put<ApiResponse<User>>(`/users/${id}`, data);
        if (!response.data.success) {
            throw new Error(response.data.message);
        }
        return response.data.data!;
    },

    // Deletar usuário (soft delete)
    async deleteUser(id: number): Promise<User> {
        const response = await api.delete<ApiResponse<User>>(`/users/${id}`);
        if (!response.data.success) {
            throw new Error(response.data.message);
        }
        return response.data.data!;
    },
};

export default api;