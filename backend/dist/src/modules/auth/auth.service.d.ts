import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '@/prisma/prisma.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
export interface JwtPayload {
    sub: string;
    email: string;
}
export interface AuthResponse {
    accessToken: string;
    admin: {
        id: string;
        email: string;
        name: string;
        avatarUrl: string | null;
    };
}
export declare class AuthService {
    private prisma;
    private jwtService;
    private configService;
    constructor(prisma: PrismaService, jwtService: JwtService, configService: ConfigService);
    register(dto: RegisterDto): Promise<AuthResponse>;
    login(dto: LoginDto): Promise<AuthResponse>;
    validateGoogleUser(profile: {
        id: string;
        email: string;
        displayName: string;
        photos?: {
            value: string;
        }[];
    }): Promise<AuthResponse>;
    validateToken(payload: JwtPayload): Promise<{
        id: string;
        email: string;
        name: string;
        avatarUrl: string | null;
    }>;
    getProfile(adminId: string): Promise<{
        id: string;
        email: string;
        name: string;
        avatarUrl: string | null;
        provider: string;
        createdAt: Date;
    }>;
    private generateAuthResponse;
}
