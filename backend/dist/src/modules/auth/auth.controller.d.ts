import { Request, Response } from 'express';
import { AuthService, AuthResponse } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
    register(dto: RegisterDto): Promise<AuthResponse>;
    login(dto: LoginDto): Promise<AuthResponse>;
    googleAuth(): Promise<void>;
    googleCallback(req: Request, res: Response): Promise<void>;
    getProfile(adminId: string): Promise<{
        id: string;
        email: string;
        name: string;
        avatarUrl: string | null;
        provider: string;
        createdAt: Date;
    }>;
}
