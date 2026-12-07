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
exports.MoviesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
const storage_service_1 = require("../storage/storage.service");
const movie_utils_1 = require("./movie.utils");
const DEFAULT_MOVIE_CATEGORIES = [
    'Aksi',
    'Horor',
    'Fiksi',
    'Drama',
    'Komedi',
    'Romansa',
    'Thriller',
    'Animasi',
    'Petualangan',
    'Sci-Fi',
    'Dokumenter',
];
let MoviesService = class MoviesService {
    prisma;
    storageService;
    constructor(prisma, storageService) {
        this.prisma = prisma;
        this.storageService = storageService;
    }
    async ensureDefaultCategories() {
        const count = await this.prisma.category.count();
        if (count === 0) {
            await this.prisma.category.createMany({
                data: DEFAULT_MOVIE_CATEGORIES.map((name) => ({ name })),
                skipDuplicates: true,
            });
        }
    }
    async getCategories() {
        await this.ensureDefaultCategories();
        return this.prisma.category.findMany({
            orderBy: { name: 'asc' },
        });
    }
    async createCategory(createCategoryDto) {
        const name = createCategoryDto.name.trim();
        const existing = await this.prisma.category.findUnique({ where: { name } });
        if (existing) {
            throw new common_1.ConflictException(`Kategori "${name}" sudah terdaftar`);
        }
        return this.prisma.category.create({
            data: { name },
        });
    }
    async removeCategory(id) {
        const existing = await this.prisma.category.findUnique({ where: { id } });
        if (!existing) {
            throw new common_1.NotFoundException('Kategori tidak ditemukan');
        }
        return this.prisma.category.delete({ where: { id } });
    }
    normalizeOptionalText(value) {
        if (value === undefined)
            return undefined;
        const trimmed = value?.trim();
        return trimmed ? trimmed : null;
    }
    async create(createMovieDto, file, baseUrl) {
        let posterUrl = this.normalizeOptionalText(createMovieDto.posterUrl) ?? null;
        if (file) {
            this.storageService.validateImageFile(file);
            const filename = `poster-${Date.now()}-${file.originalname.replace(/[^a-zA-Z0-9.-]/g, '_')}`;
            posterUrl = await this.storageService.uploadFile('movie-posters', filename, file.buffer, file.mimetype, baseUrl);
        }
        const movie = await this.prisma.movie.create({
            data: {
                title: createMovieDto.title.trim(),
                description: this.normalizeOptionalText(createMovieDto.description) ?? null,
                duration: createMovieDto.duration,
                posterUrl,
                trailerUrl: this.normalizeOptionalText(createMovieDto.trailerUrl) ?? null,
                category: this.normalizeOptionalText(createMovieDto.category) ?? null,
                ageRating: this.normalizeOptionalText(createMovieDto.ageRating) ?? null,
            },
        });
        return (0, movie_utils_1.formatMovieWithTrailer)(movie);
    }
    async findAllActive(category) {
        const categoryFilter = category?.trim();
        const movies = await this.prisma.movie.findMany({
            where: categoryFilter
                ? {
                    category: {
                        contains: categoryFilter,
                    },
                }
                : undefined,
            include: {
                showtimes: {
                    where: {
                        startTime: {
                            gte: new Date(),
                        },
                    },
                    orderBy: {
                        startTime: 'asc',
                    },
                },
            },
        });
        return movies.map(movie_utils_1.formatMovieWithTrailer);
    }
    async findOne(id) {
        const movie = await this.prisma.movie.findUnique({
            where: { id },
            include: {
                showtimes: {
                    include: {
                        studio: {
                            include: { cinema: true },
                        },
                    },
                    orderBy: {
                        startTime: 'asc',
                    },
                },
            },
        });
        if (!movie) {
            throw new common_1.NotFoundException('Film tidak ditemukan');
        }
        return (0, movie_utils_1.formatMovieWithTrailer)(movie);
    }
    async update(id, updateMovieDto, file, baseUrl) {
        const existing = await this.prisma.movie.findUnique({ where: { id } });
        if (!existing) {
            throw new common_1.NotFoundException('Film tidak ditemukan');
        }
        const data = {};
        if (updateMovieDto.title !== undefined)
            data.title = updateMovieDto.title.trim();
        if (updateMovieDto.duration !== undefined)
            data.duration = updateMovieDto.duration;
        if (updateMovieDto.description !== undefined) {
            data.description = this.normalizeOptionalText(updateMovieDto.description);
        }
        if (updateMovieDto.posterUrl !== undefined) {
            data.posterUrl = this.normalizeOptionalText(updateMovieDto.posterUrl);
        }
        if (updateMovieDto.trailerUrl !== undefined) {
            data.trailerUrl = this.normalizeOptionalText(updateMovieDto.trailerUrl);
        }
        if (updateMovieDto.category !== undefined) {
            data.category = this.normalizeOptionalText(updateMovieDto.category);
        }
        if (updateMovieDto.ageRating !== undefined) {
            data.ageRating = this.normalizeOptionalText(updateMovieDto.ageRating);
        }
        if (file) {
            this.storageService.validateImageFile(file);
            const filename = `poster-${Date.now()}-${file.originalname.replace(/[^a-zA-Z0-9.-]/g, '_')}`;
            data.posterUrl = await this.storageService.uploadFile('movie-posters', filename, file.buffer, file.mimetype, baseUrl);
        }
        const updated = await this.prisma.movie.update({
            where: { id },
            data,
        });
        return (0, movie_utils_1.formatMovieWithTrailer)(updated);
    }
    async uploadPoster(id, file, baseUrl) {
        const existing = await this.prisma.movie.findUnique({ where: { id } });
        if (!existing) {
            throw new common_1.NotFoundException('Film tidak ditemukan');
        }
        this.storageService.validateImageFile(file);
        const filename = `poster-${id}-${Date.now()}-${file.originalname.replace(/[^a-zA-Z0-9.-]/g, '_')}`;
        const posterUrl = await this.storageService.uploadFile('movie-posters', filename, file.buffer, file.mimetype, baseUrl);
        const updated = await this.prisma.movie.update({
            where: { id },
            data: { posterUrl },
        });
        return (0, movie_utils_1.formatMovieWithTrailer)(updated);
    }
    async remove(id) {
        const existing = await this.prisma.movie.findUnique({ where: { id } });
        if (!existing) {
            throw new common_1.NotFoundException('Film tidak ditemukan');
        }
        return this.prisma.movie.delete({
            where: { id },
        });
    }
};
exports.MoviesService = MoviesService;
exports.MoviesService = MoviesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        storage_service_1.StorageService])
], MoviesService);
//# sourceMappingURL=movies.service.js.map