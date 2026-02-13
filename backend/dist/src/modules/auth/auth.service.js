"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const config_1 = require("@nestjs/config");
const bcrypt = require("bcrypt");
const prisma_service_1 = require("../../prisma/prisma.service");
let AuthService = class AuthService {
    constructor(prisma, jwtService, configService) {
        this.prisma = prisma;
        this.jwtService = jwtService;
        this.configService = configService;
    }
    async register(dto) {
        const existingAdmin = await this.prisma.admin.findUnique({
            where: { email: dto.email },
        });
        if (existingAdmin) {
            throw new common_1.ConflictException('Email already registered');
        }
        const hashedPassword = await bcrypt.hash(dto.password, 12);
        const admin = await this.prisma.admin.create({
            data: {
                email: dto.email,
                password: hashedPassword,
                name: dto.name,
                provider: 'local',
            },
        });
        return this.generateAuthResponse(admin);
    }
    async login(dto) {
        const admin = await this.prisma.admin.findUnique({
            where: { email: dto.email },
        });
        if (!admin || !admin.password) {
            throw new common_1.UnauthorizedException('Invalid credentials');
        }
        const isPasswordValid = await bcrypt.compare(dto.password, admin.password);
        if (!isPasswordValid) {
            throw new common_1.UnauthorizedException('Invalid credentials');
        }
        return this.generateAuthResponse(admin);
    }
    async validateGoogleUser(profile) {
        const { id, email, displayName, photos } = profile;
        const avatarUrl = photos?.[0]?.value || null;
        let admin = await this.prisma.admin.findFirst({
            where: {
                OR: [{ providerId: id }, { email }],
            },
        });
        if (admin) {
            admin = await this.prisma.admin.update({
                where: { id: admin.id },
                data: {
                    provider: 'google',
                    providerId: id,
                    avatarUrl: avatarUrl || admin.avatarUrl,
                },
            });
        }
        else {
            const adminCount = await this.prisma.admin.count();
            if (adminCount > 0) {
                throw new common_1.UnauthorizedException('No account found with this email. Please contact the administrator.');
            }
            admin = await this.prisma.admin.create({
                data: {
                    email,
                    name: displayName,
                    avatarUrl,
                    provider: 'google',
                    providerId: id,
                },
            });
        }
        return this.generateAuthResponse(admin);
    }
    async validateToken(payload) {
        const admin = await this.prisma.admin.findUnique({
            where: { id: payload.sub },
            select: {
                id: true,
                email: true,
                name: true,
                avatarUrl: true,
            },
        });
        if (!admin) {
            throw new common_1.UnauthorizedException('Admin not found');
        }
        return admin;
    }
    async getProfile(adminId) {
        const admin = await this.prisma.admin.findUnique({
            where: { id: adminId },
            select: {
                id: true,
                email: true,
                name: true,
                avatarUrl: true,
                provider: true,
                createdAt: true,
            },
        });
        if (!admin) {
            throw new common_1.UnauthorizedException('Admin not found');
        }
        return admin;
    }
    generateAuthResponse(admin) {
        const payload = {
            sub: admin.id,
            email: admin.email,
        };
        return {
            accessToken: this.jwtService.sign(payload),
            admin: {
                id: admin.id,
                email: admin.email,
                name: admin.name,
                avatarUrl: admin.avatarUrl,
            },
        };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        jwt_1.JwtService,
        config_1.ConfigService])
], AuthService);
//# sourceMappingURL=auth.service.js.map