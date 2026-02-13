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
exports.SkillsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let SkillsService = class SkillsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getAllCategories() {
        return this.prisma.skillCategory.findMany({
            include: {
                skills: {
                    orderBy: { order: 'asc' },
                },
            },
            orderBy: { order: 'asc' },
        });
    }
    async getCategoryById(id) {
        const category = await this.prisma.skillCategory.findUnique({
            where: { id },
            include: {
                skills: {
                    orderBy: { order: 'asc' },
                },
            },
        });
        if (!category) {
            throw new common_1.NotFoundException(`Category with ID ${id} not found`);
        }
        return category;
    }
    async createCategory(dto) {
        const maxOrder = await this.prisma.skillCategory.aggregate({
            _max: { order: true },
        });
        const newOrder = (maxOrder._max.order ?? -1) + 1;
        return this.prisma.skillCategory.create({
            data: {
                name: dto.name,
                order: dto.order ?? newOrder,
            },
            include: {
                skills: true,
            },
        });
    }
    async updateCategory(id, dto) {
        await this.getCategoryById(id);
        return this.prisma.skillCategory.update({
            where: { id },
            data: dto,
            include: {
                skills: {
                    orderBy: { order: 'asc' },
                },
            },
        });
    }
    async deleteCategory(id) {
        await this.getCategoryById(id);
        return this.prisma.skillCategory.delete({
            where: { id },
        });
    }
    async reorderCategories(dto) {
        const updates = dto.items.map((item, index) => this.prisma.skillCategory.update({
            where: { id: item.id },
            data: { order: index },
        }));
        await this.prisma.$transaction(updates);
        return this.getAllCategories();
    }
    async createSkill(dto) {
        await this.getCategoryById(dto.categoryId);
        const maxOrder = await this.prisma.skill.aggregate({
            where: { categoryId: dto.categoryId },
            _max: { order: true },
        });
        const newOrder = (maxOrder._max.order ?? -1) + 1;
        return this.prisma.skill.create({
            data: {
                name: dto.name,
                categoryId: dto.categoryId,
                order: dto.order ?? newOrder,
            },
        });
    }
    async updateSkill(id, dto) {
        const skill = await this.prisma.skill.findUnique({
            where: { id },
        });
        if (!skill) {
            throw new common_1.NotFoundException(`Skill with ID ${id} not found`);
        }
        return this.prisma.skill.update({
            where: { id },
            data: dto,
        });
    }
    async deleteSkill(id) {
        const skill = await this.prisma.skill.findUnique({
            where: { id },
        });
        if (!skill) {
            throw new common_1.NotFoundException(`Skill with ID ${id} not found`);
        }
        return this.prisma.skill.delete({
            where: { id },
        });
    }
    async reorderSkills(categoryId, dto) {
        await this.getCategoryById(categoryId);
        const updates = dto.items.map((item, index) => this.prisma.skill.update({
            where: { id: item.id },
            data: { order: index },
        }));
        await this.prisma.$transaction(updates);
        return this.getCategoryById(categoryId);
    }
};
exports.SkillsService = SkillsService;
exports.SkillsService = SkillsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], SkillsService);
//# sourceMappingURL=skills.service.js.map