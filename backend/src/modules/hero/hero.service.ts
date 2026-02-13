import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';
import { UpdateHeroDto } from './dto/update-hero.dto';

@Injectable()
export class HeroService {
  constructor(private prisma: PrismaService) {}

  /**
   * Get the hero section data
   * Creates default if doesn't exist
   */
  async getHero() {
    let hero = await this.prisma.hero.findUnique({
      where: { id: 'default' },
    });

    // Create default hero if not exists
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

  /**
   * Update the hero section
   */
  async updateHero(dto: UpdateHeroDto) {
    // Ensure hero exists first
    await this.getHero();

    return this.prisma.hero.update({
      where: { id: 'default' },
      data: dto,
    });
  }
}
