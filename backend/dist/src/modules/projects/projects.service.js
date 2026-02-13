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
exports.ProjectsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let ProjectsService = class ProjectsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getAllProjects(includeHidden = false) {
        return this.prisma.project.findMany({
            where: includeHidden ? {} : { isVisible: true },
            orderBy: [{ featured: 'desc' }, { order: 'asc' }],
        });
    }
    async getProjectById(id) {
        const project = await this.prisma.project.findUnique({
            where: { id },
        });
        if (!project) {
            throw new common_1.NotFoundException(`Project with ID ${id} not found`);
        }
        return project;
    }
    async createProject(dto) {
        const maxOrder = await this.prisma.project.aggregate({
            _max: { order: true },
        });
        const newOrder = (maxOrder._max.order ?? -1) + 1;
        return this.prisma.project.create({
            data: {
                title: dto.title,
                description: dto.description,
                details: dto.details,
                imageUrl: dto.imageUrl,
                liveUrl: dto.liveUrl,
                githubUrl: dto.githubUrl,
                techStack: dto.techStack || [],
                featured: dto.featured ?? false,
                isVisible: dto.isVisible ?? true,
                order: dto.order ?? newOrder,
            },
        });
    }
    async updateProject(id, dto) {
        await this.getProjectById(id);
        return this.prisma.project.update({
            where: { id },
            data: dto,
        });
    }
    async deleteProject(id) {
        await this.getProjectById(id);
        return this.prisma.project.delete({
            where: { id },
        });
    }
    async reorderProjects(dto) {
        const updates = dto.items.map((item, index) => this.prisma.project.update({
            where: { id: item.id },
            data: { order: index },
        }));
        await this.prisma.$transaction(updates);
        return this.getAllProjects(true);
    }
    async toggleVisibility(id) {
        const project = await this.getProjectById(id);
        return this.prisma.project.update({
            where: { id },
            data: { isVisible: !project.isVisible },
        });
    }
    async toggleFeatured(id) {
        const project = await this.getProjectById(id);
        return this.prisma.project.update({
            where: { id },
            data: { featured: !project.featured },
        });
    }
};
exports.ProjectsService = ProjectsService;
exports.ProjectsService = ProjectsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ProjectsService);
//# sourceMappingURL=projects.service.js.map