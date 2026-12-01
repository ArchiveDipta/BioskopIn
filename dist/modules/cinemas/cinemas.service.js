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
exports.CinemasService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
const studio_utils_1 = require("../studios/studio.utils");
let CinemasService = class CinemasService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createCinemaDto) {
        return this.prisma.cinema.create({
            data: createCinemaDto,
        });
    }
    async findAll(city) {
        const cinemas = await this.prisma.cinema.findMany({
            where: city ? { city } : undefined,
            include: {
                studios: {
                    include: studio_utils_1.STUDIO_SHOWTIMES_INCLUDE,
                },
            },
        });
        return cinemas.map((cinema) => ({
            ...cinema,
            studios: cinema.studios.map(studio_utils_1.formatStudioWithMovieTitle),
        }));
    }
    async findOne(id) {
        const cinema = await this.prisma.cinema.findUnique({
            where: { id },
            include: {
                studios: {
                    include: studio_utils_1.STUDIO_SHOWTIMES_INCLUDE,
                },
            },
        });
        if (!cinema)
            return null;
        return {
            ...cinema,
            studios: cinema.studios.map(studio_utils_1.formatStudioWithMovieTitle),
        };
    }
    async remove(id) {
        return this.prisma.cinema.delete({
            where: { id },
        });
    }
};
exports.CinemasService = CinemasService;
exports.CinemasService = CinemasService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CinemasService);
//# sourceMappingURL=cinemas.service.js.map