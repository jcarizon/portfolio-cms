import { HeroService } from './hero.service';
import { UpdateHeroDto } from './dto/update-hero.dto';
export declare class HeroController {
    private heroService;
    constructor(heroService: HeroService);
    getHero(): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        initials: string;
        fullName: string;
        title: string;
        location: string;
        profileImage: string | null;
        gradientFrom: string;
        gradientTo: string;
    }>;
    updateHero(dto: UpdateHeroDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        initials: string;
        fullName: string;
        title: string;
        location: string;
        profileImage: string | null;
        gradientFrom: string;
        gradientTo: string;
    }>;
}
