import { SkillsService } from './skills.service';
import { CreateSkillCategoryDto, UpdateSkillCategoryDto, CreateSkillDto, UpdateSkillDto, ReorderSkillsDto } from './dto';
export declare class SkillsController {
    private skillsService;
    constructor(skillsService: SkillsService);
    getAllCategories(): Promise<({
        skills: {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            order: number;
            categoryId: string;
        }[];
    } & {
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        order: number;
    })[]>;
    getCategoryById(id: string): Promise<{
        skills: {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            order: number;
            categoryId: string;
        }[];
    } & {
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        order: number;
    }>;
    createCategory(dto: CreateSkillCategoryDto): Promise<{
        skills: {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            order: number;
            categoryId: string;
        }[];
    } & {
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        order: number;
    }>;
    updateCategory(id: string, dto: UpdateSkillCategoryDto): Promise<{
        skills: {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            order: number;
            categoryId: string;
        }[];
    } & {
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        order: number;
    }>;
    deleteCategory(id: string): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        order: number;
    }>;
    reorderCategories(dto: ReorderSkillsDto): Promise<({
        skills: {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            order: number;
            categoryId: string;
        }[];
    } & {
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        order: number;
    })[]>;
    createSkill(dto: CreateSkillDto): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        order: number;
        categoryId: string;
    }>;
    updateSkill(id: string, dto: UpdateSkillDto): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        order: number;
        categoryId: string;
    }>;
    deleteSkill(id: string): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        order: number;
        categoryId: string;
    }>;
    reorderSkills(categoryId: string, dto: ReorderSkillsDto): Promise<{
        skills: {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            order: number;
            categoryId: string;
        }[];
    } & {
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        order: number;
    }>;
}
