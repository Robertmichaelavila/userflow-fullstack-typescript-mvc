export interface IUser {
    id: number;
    email: string;
    name: string;
    age?: number;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}

export interface CreateUserDTO {
    email: string;
    name: string;
    age?: number | null;
}

export interface UpdateUserDTO {
    email?: string;
    name?: string;
    age?: number | null;
    isActive?: boolean;
}

export class User {
    constructor(
        public id: number,
        public email: string,
        public name: string,
        public age: number | null,
        public isActive: boolean,
        public createdAt: Date,
        public updatedAt: Date
    ) { }

    static fromPrisma(data: any): User {
        return new User(
            data.id,
            data.email,
            data.name,
            data.age,
            data.isActive,
            new Date(data.createdAt),
            new Date(data.updatedAt)
        );
    }

    toJSON() {
        return {
            id: this.id,
            email: this.email,
            name: this.name,
            age: this.age,
            isActive: this.isActive,
            createdAt: this.createdAt.toISOString(),
            updatedAt: this.updatedAt.toISOString(),
        };
    }
}