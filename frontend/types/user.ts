export interface User {
    id: number;
    email: string;
    name: string;
    age?: number;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface CreateUserDTO {
    email: string;
    name: string;
    age?: number;
}

export interface UpdateUserDTO extends Partial<CreateUserDTO> {
    isActive?: boolean;
}

export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    message: string;
    error?: string;
}

export interface UserListResponse {
    users: User[];
    total: number;
}