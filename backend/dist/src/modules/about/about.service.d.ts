import { PrismaService } from '@/prisma/prisma.service';
import { UpdateAboutDto } from './dto/update-about.dto';
export interface AboutParagraph {
    id: string;
    text: string;
    order: number;
}
export declare class AboutService {
    private prisma;
    constructor(prisma: PrismaService);
    getAbout(): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        content: import("@prisma/client/runtime/library").JsonValue;
    }>;
    updateAbout(dto: UpdateAboutDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        content: import("@prisma/client/runtime/library").JsonValue;
    }>;
    private generateId;
}
