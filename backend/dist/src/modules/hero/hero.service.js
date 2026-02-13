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
exports.HeroService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let HeroService = class HeroService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getHero() {
        let hero = await this.prisma.hero.findUnique({
            where: { id: 'default' },
        });
        if (!hero) {
            hero = await this.prisma.hero.create({
                data: {
                    id: 'default',
                    initials: 'JC',
                    fullName: 'Jhon Mark Carizon',
                    title: 'Web Developer',
                    location: 'Mandaue City, Cebu, Philippines',
                    gradientFrom: '#667eea',
                    gradientTo: '#764ba2',
                },
            });
        }
        return hero;
    }
    async updateHero(dto) {
        await this.getHero();
        return this.prisma.hero.update({
            where: { id: 'default' },
            data: dto,
        });
    }
};
exports.HeroService = HeroService;
exports.HeroService = HeroService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], HeroService);
//# sourceMappingURL=hero.service.js.map