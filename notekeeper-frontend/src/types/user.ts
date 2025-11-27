export interface UserRegistration {
    email: string;
    username: string;
    password: string;
}

export interface UserLogin{
    email: string;
    password: string;
}

export interface UserResponse {
    email: string;
    username: string;
    createdAt: number;
}

export interface AuthResponse {
    success: boolean;
    message: string;
    user?: UserResponse;
}