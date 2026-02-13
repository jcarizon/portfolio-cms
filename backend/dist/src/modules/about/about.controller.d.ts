import { AboutService } from './about.service';
import { UpdateAboutDto } from './dto/update-about.dto';
export declare class AboutController {
    private aboutService;
    constructor(aboutService: AboutService);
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
}
