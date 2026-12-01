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
exports.StudiosService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
const studio_utils_1 = require("./studio.utils");
let StudiosService = class StudiosService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createStudioDto) {
        const { cinemaId, name, movieTitle, rows, seatsPerRow } = createStudioDto;
        const totalCapacity = rows * seatsPerRow;
        const normalizedMovieTitle = movieTitle?.trim() || null;
        const cinema = await this.prisma.cinema.findUnique({ where: { id: cinemaId } });
        if (!cinema) {
            throw new common_1.NotFoundException('Bioskop tidak ditemukan');
        }
        return this.prisma.$transaction(async (tx) => {
            const studio = await tx.studio.create({
                data: {
                    cinemaId,
                    name,
                    movieTitle: normalizedMovieTitle,
                    totalCapacity,
                },
            });
            const seatsData = [];
            const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
            for (let i = 0; i < rows; i++) {
                const rowLetter = alphabet[i];
                for (let j = 1; j <= seatsPerRow; j++) {
                    seatsData.push({
                        studioId: studio.id,
                        row: rowLetter,
                        number: j,
                    });
                }
            }
            await tx.seat.createMany({
                data: seatsData,
            });
            return {
                ...studio,
                movieTitles: studio.movieTitle ? [studio.movieTitle] : [],
            };
        });
    }
    async findAll(cinemaId, movieTitle) {
        const normalizedFilter = movieTitle?.trim();
        const where = {};
        if (cinemaId) {
            where.cinemaId = cinemaId;
        }
        if (normalizedFilter) {
            where.OR = [
                { movieTitle: { contains: normalizedFilter } },
                { showtimes: { some: { movie: { title: { contains: normalizedFilter } } } } },
            ];
        }
        const studios = await this.prisma.studio.findMany({
            where: Object.keys(where).length > 0 ? where : undefined,
            include: {
                _count: {
                    select: { seats: true },
                },
                ...studio_utils_1.STUDIO_SHOWTIMES_INCLUDE,
            },
        });
        return studios.map(studio_utils_1.formatStudioWithMovieTitle);
    }
    async findOne(id) {
        const studio = await this.prisma.studio.findUnique({
            where: { id },
            include: {
                seats: true,
                ...studio_utils_1.STUDIO_SHOWTIMES_INCLUDE,
            },
        });
        if (!studio)
            throw new common_1.NotFoundException('Studio tidak ditemukan');
        return (0, studio_utils_1.formatStudioWithMovieTitle)(studio);
    }
    async update(id, updateStudioDto) {
        const existing = await this.prisma.studio.findUnique({ where: { id } });
        if (!existing)
            throw new common_1.NotFoundException('Studio tidak ditemukan');
        if (updateStudioDto.cinemaId !== undefined) {
            const cinema = await this.prisma.cinema.findUnique({
                where: { id: updateStudioDto.cinemaId },
            });
            if (!cinema)
                throw new common_1.NotFoundException('Bioskop tidak ditemukan');
        }
        const data = {};
        if (updateStudioDto.cinemaId !== undefined)
            data.cinemaId = updateStudioDto.cinemaId;
        if (updateStudioDto.name !== undefined)
            data.name = updateStudioDto.name;
        if (updateStudioDto.movieTitle !== undefined) {
            data.movieTitle = updateStudioDto.movieTitle?.trim() || null;
        }
        const updated = await this.prisma.studio.update({
            where: { id },
            data,
            include: studio_utils_1.STUDIO_SHOWTIMES_INCLUDE,
        });
        return (0, studio_utils_1.formatStudioWithMovieTitle)(updated);
    }
    async remove(id) {
        const existing = await this.prisma.studio.findUnique({ where: { id } });
        if (!existing)
            throw new common_1.NotFoundException('Studio tidak ditemukan');
        return this.prisma.$transaction(async (tx) => {
            await tx.seat.deleteMany({ where: { studioId: id } });
            return tx.studio.delete({ where: { id } });
        });
    }
};
exports.StudiosService = StudiosService;
exports.StudiosService = StudiosService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], StudiosService);
//# sourceMappingURL=studios.service.js.map