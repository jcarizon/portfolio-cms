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
exports.AboutService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let AboutService = class AboutService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getAbout() {
        let about = await this.prisma.about.findUnique({
            where: { id: 'default' },
        });
        if (!about) {
            about = await this.prisma.about.create({
                data: {
                    id: 'default',
                    content: [
                        {
                            id: '1',
                            text: 'Web developer with 8+ years of experience in building ERP, HRIS, and e-commerce platforms using Vue, React, Node.js, Laravel, and AWS. Skilled in leading frontend teams, optimizing UI performance, and delivering scalable cloud-based apps.',
                            order: 0,
                        },
                        {
                            id: '2',
                            text: 'Mainly a frontend engineer but solid knowledge about backend technologies like PHP, Nest, and Express. Currently working as a solo mobile developer on LeadAI, building AI-powered solutions with React Native and Redux Toolkit.',
                            order: 1,
                        },
                    ],
                },
            });
        }
        return about;
    }
    async updateAbout(dto) {
        await this.getAbout();
        const normalizedContent = dto.content.map((p, index) => ({
            id: p.id || this.generateId(),
            text: p.text,
            order: p.order ?? index,
        }));
        normalizedContent.sort((a, b) => a.order - b.order);
        return this.prisma.about.update({
            where: { id: 'default' },
            data: {
                content: normalizedContent,
            },
        });
    }
    generateId() {
        return Math.random().toString(36).substring(2, 11);
    }
};
exports.AboutService = AboutService;
exports.AboutService = AboutService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], AboutService);
//# sourceMappingURL=about.service.js.map