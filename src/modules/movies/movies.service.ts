import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateMovieDto } from './dto/create-movie.dto';
import { CreateCategoryDto } from './dto/create-category.dto';
import { StorageService } from 'src/modules/storage/storage.service';
import { formatMovieWithTrailer } from './movie.utils';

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

@Injectable()
export class MoviesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly storageService: StorageService,
  ) {}

  private async ensureDefaultCategories() {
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

  async createCategory(createCategoryDto: CreateCategoryDto) {
    const name = createCategoryDto.name.trim();
    const existing = await this.prisma.category.findUnique({ where: { name } });
    if (existing) {
      throw new ConflictException(`Kategori "${name}" sudah terdaftar`);
    }
    return this.prisma.category.create({
      data: { name },
    });
  }

  async removeCategory(id: number) {
    const existing = await this.prisma.category.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException('Kategori tidak ditemukan');
    }
    return this.prisma.category.delete({ where: { id } });
  }

  private normalizeOptionalText(value?: string | null): string | null | undefined {
    if (value === undefined) return undefined;
    const trimmed = value?.trim();
    return trimmed ? trimmed : null;
  }

  async create(
    createMovieDto: CreateMovieDto,
    file?: Express.Multer.File,
    baseUrl?: string,
  ) {
    let posterUrl = this.normalizeOptionalText(createMovieDto.posterUrl) ?? null;

    if (file) {
      this.storageService.validateImageFile(file);
      const filename = `poster-${Date.now()}-${file.originalname.replace(/[^a-zA-Z0-9.-]/g, '_')}`;
      posterUrl = await this.storageService.uploadFile(
        'movie-posters',
        filename,
        file.buffer,
        file.mimetype,
        baseUrl,
      );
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

    return formatMovieWithTrailer(movie);
  }

  async findAllActive(category?: string) {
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

    return movies.map(formatMovieWithTrailer);
  }

  async findOne(id: number) {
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
      throw new NotFoundException('Film tidak ditemukan');
    }

    return formatMovieWithTrailer(movie);
  }

  async update(
    id: number,
    updateMovieDto: any,
    file?: Express.Multer.File,
    baseUrl?: string,
  ) {
    const existing = await this.prisma.movie.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException('Film tidak ditemukan');
    }

    const data: any = {};
    if (updateMovieDto.title !== undefined) data.title = updateMovieDto.title.trim();
    if (updateMovieDto.duration !== undefined) data.duration = updateMovieDto.duration;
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
      data.posterUrl = await this.storageService.uploadFile(
        'movie-posters',
        filename,
        file.buffer,
        file.mimetype,
        baseUrl,
      );
    }

    const updated = await this.prisma.movie.update({
      where: { id },
      data,
    });

    return formatMovieWithTrailer(updated);
  }

  async uploadPoster(id: number, file: Express.Multer.File, baseUrl?: string) {
    const existing = await this.prisma.movie.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException('Film tidak ditemukan');
    }

    this.storageService.validateImageFile(file);
    const filename = `poster-${id}-${Date.now()}-${file.originalname.replace(/[^a-zA-Z0-9.-]/g, '_')}`;
    const posterUrl = await this.storageService.uploadFile(
      'movie-posters',
      filename,
      file.buffer,
      file.mimetype,
      baseUrl,
    );

    const updated = await this.prisma.movie.update({
      where: { id },
      data: { posterUrl },
    });

    return formatMovieWithTrailer(updated);
  }

  async remove(id: number) {
    const existing = await this.prisma.movie.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException('Film tidak ditemukan');
    }
    return this.prisma.movie.delete({
      where: { id },
    });
  }
}
