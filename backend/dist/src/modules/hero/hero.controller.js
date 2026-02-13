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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.HeroController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const hero_service_1 = require("./hero.service");
const update_hero_dto_1 = require("./dto/update-hero.dto");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
let HeroController = class HeroController {
    constructor(heroService) {
        this.heroService = heroService;
    }
    async getHero() {
        return this.heroService.getHero();
    }
    async updateHero(dto) {
        return this.heroService.updateHero(dto);
    }
};
exports.HeroController = HeroController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get hero section data (public)' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Hero data retrieved' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], HeroController.prototype, "getHero", null);
__decorate([
    (0, common_1.Put)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Update hero section (admin only)' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Hero updated successfully' }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Unauthorized' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [update_hero_dto_1.UpdateHeroDto]),
    __metadata("design:returntype", Promise)
], HeroController.prototype, "updateHero", null);
exports.HeroController = HeroController = __decorate([
    (0, swagger_1.ApiTags)('Hero Section'),
    (0, common_1.Controller)('hero'),
    __metadata("design:paramtypes", [hero_service_1.HeroService])
], HeroController);
//# sourceMappingURL=hero.controller.js.map