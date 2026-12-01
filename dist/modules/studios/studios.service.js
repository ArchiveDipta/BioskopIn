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
    parseDateOrThrow(value, fieldName) {
        const parsed = new Date(value);
        if (isNaN(parsed.getTime())) {
            throw new common_1.BadRequestException(`Format tanggal ${fieldName} tidak valid (contoh: 2026-12-03)`);
        }
        return parsed;
    }
    validateDateRange(startDate, endDate) {
        if (startDate && endDate && endDate < startDate) {
            throw new common_1.BadRequestException('Tanggal akhir masa tayang (endDate) tidak boleh lebih awal dari startDate');
        }
    }
    async resolveMovieForStudio(movieId, movieTitle) {
        if (movieId !== undefined) {
            if (movieId === null) {
                return {
                    movieId: null,
                    movieTitle: movieTitle !== undefined ? movieTitle?.trim() || null : null,
                };
            }
            const movie = await this.prisma.movie.findUnique({ where: { id: movieId } });
            if (!movie) {
                throw new common_1.NotFoundException('Film tidak ditemukan');
            }
            return {
                movieId: movie.id,
                movieTitle: movieTitle?.trim() || movie.title,
            };
        }
        if (movieTitle !== undefined) {
            const normalized = movieTitle?.trim() || null;
            if (!normalized) {
                return { movieId: null, movieTitle: null };
            }
            const matchedMovie = await this.prisma.movie.findFirst({
                where: { title: normalized },
            });
            return {
                movieId: matchedMovie?.id ?? undefined,
                movieTitle: normalized,
            };
        }
        return {};
    }
    buildSeatsData(studioId, rows, seatsPerRow) {
        const seatsData = [];
        const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        for (let i = 0; i < rows; i++) {
            const rowLetter = alphabet[i];
            for (let j = 1; j <= seatsPerRow; j++) {
                seatsData.push({
                    studioId,
                    row: rowLetter,
                    number: j,
                });
            }
        }
        return seatsData;
    }
    async create(createStudioDto) {
        const { cinemaId, movieId, name, movieTitle, rows, seatsPerRow, screeningTimes, startDate, endDate, } = createStudioDto;
        const cinema = await this.prisma.cinema.findUnique({ where: { id: cinemaId } });
        if (!cinema) {
            throw new common_1.NotFoundException('Bioskop tidak ditemukan');
        }
        const parsedStartDate = startDate ? this.parseDateOrThrow(startDate, 'startDate') : null;
        const parsedEndDate = endDate ? this.parseDateOrThrow(endDate, 'endDate') : null;
        this.validateDateRange(parsedStartDate, parsedEndDate);
        const resolvedMovie = await this.resolveMovieForStudio(movieId, movieTitle);
        const totalCapacity = rows * seatsPerRow;
        const createdStudio = await this.prisma.$transaction(async (tx) => {
            const studio = await tx.studio.create({
                data: {
                    cinemaId,
                    movieId: resolvedMovie.movieId ?? null,
                    name,
                    movieTitle: resolvedMovie.movieTitle ?? null,
                    totalCapacity,
                    rows,
                    seatsPerRow,
                    screeningTimes: screeningTimes ?? undefined,
                    startDate: parsedStartDate,
                    endDate: parsedEndDate,
                },
            });
            await tx.seat.createMany({
                data: this.buildSeatsData(studio.id, rows, seatsPerRow),
            });
            return tx.studio.findUniqueOrThrow({
                where: { id: studio.id },
                include: {
                    cinema: true,
                    ...studio_utils_1.STUDIO_SHOWTIMES_INCLUDE,
                },
            });
        });
        return (0, studio_utils_1.formatStudioWithMovieTitle)(createdStudio);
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
                { movie: { title: { contains: normalizedFilter } } },
                { showtimes: { some: { movie: { title: { contains: normalizedFilter } } } } },
            ];
        }
        const studios = await this.prisma.studio.findMany({
            where: Object.keys(where).length > 0 ? where : undefined,
            include: {
                cinema: true,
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
                cinema: true,
                seats: true,
                ...studio_utils_1.STUDIO_SHOWTIMES_INCLUDE,
            },
        });
        if (!studio)
            throw new common_1.NotFoundException('Studio tidak ditemukan');
        return (0, studio_utils_1.formatStudioWithMovieTitle)(studio);
    }
    async update(id, updateStudioDto) {
        const existing = await this.prisma.studio.findUnique({
            where: { id },
            include: { seats: true },
        });
        if (!existing)
            throw new common_1.NotFoundException('Studio tidak ditemukan');
        if (updateStudioDto.cinemaId !== undefined) {
            const cinema = await this.prisma.cinema.findUnique({
                where: { id: updateStudioDto.cinemaId },
            });
            if (!cinema)
                throw new common_1.NotFoundException('Bioskop tidak ditemukan');
        }
        const parsedStartDate = updateStudioDto.startDate === undefined
            ? existing.startDate
            : updateStudioDto.startDate === null
                ? null
                : this.parseDateOrThrow(updateStudioDto.startDate, 'startDate');
        const parsedEndDate = updateStudioDto.endDate === undefined
            ? existing.endDate
            : updateStudioDto.endDate === null
                ? null
                : this.parseDateOrThrow(updateStudioDto.endDate, 'endDate');
        this.validateDateRange(parsedStartDate, parsedEndDate);
        const resolvedMovie = await this.resolveMovieForStudio(updateStudioDto.movieId, updateStudioDto.movieTitle);
        const data = {};
        if (updateStudioDto.cinemaId !== undefined)
            data.cinemaId = updateStudioDto.cinemaId;
        if (updateStudioDto.name !== undefined)
            data.name = updateStudioDto.name;
        if (resolvedMovie.movieId !== undefined)
            data.movieId = resolvedMovie.movieId;
        if (resolvedMovie.movieTitle !== undefined)
            data.movieTitle = resolvedMovie.movieTitle;
        if (updateStudioDto.screeningTimes !== undefined) {
            data.screeningTimes = updateStudioDto.screeningTimes;
        }
        if (updateStudioDto.startDate !== undefined)
            data.startDate = parsedStartDate;
        if (updateStudioDto.endDate !== undefined)
            data.endDate = parsedEndDate;
        const currentRows = existing.rows ??
            (existing.seats.length > 0 ? new Set(existing.seats.map((s) => s.row)).size : null);
        const currentSeatsPerRow = existing.seatsPerRow ??
            (currentRows && existing.totalCapacity
                ? Math.floor(existing.totalCapacity / currentRows)
                : null);
        const targetRows = updateStudioDto.rows ?? currentRows;
        const targetSeatsPerRow = updateStudioDto.seatsPerRow ?? currentSeatsPerRow;
        const layoutChanged = (updateStudioDto.rows !== undefined || updateStudioDto.seatsPerRow !== undefined) &&
            targetRows &&
            targetSeatsPerRow &&
            (targetRows !== currentRows || targetSeatsPerRow !== currentSeatsPerRow);
        const updated = await this.prisma.$transaction(async (tx) => {
            if (layoutChanged && targetRows && targetSeatsPerRow) {
                const bookedCount = await tx.orderTicket.count({
                    where: { seat: { studioId: id } },
                });
                if (bookedCount > 0) {
                    throw new common_1.ConflictException('Tidak dapat mengubah jumlah baris atau kursi karena sudah ada tiket yang dipesan di studio ini');
                }
                await tx.seatHold.deleteMany({
                    where: { seat: { studioId: id } },
                });
                await tx.seat.deleteMany({ where: { studioId: id } });
                await tx.seat.createMany({
                    data: this.buildSeatsData(id, targetRows, targetSeatsPerRow),
                });
                data.rows = targetRows;
                data.seatsPerRow = targetSeatsPerRow;
                data.totalCapacity = targetRows * targetSeatsPerRow;
            }
            return tx.studio.update({
                where: { id },
                data,
                include: {
                    cinema: true,
                    ...studio_utils_1.STUDIO_SHOWTIMES_INCLUDE,
                },
            });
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