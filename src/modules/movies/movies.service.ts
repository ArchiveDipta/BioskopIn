import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateMovieDto } from './dto/create-movie.dto';
import { CreateCategoryDto } from './dto/create-category.dto';
import { StorageService } from 'src/modules/storage/storage.service';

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

  async create(createMovieDto: CreateMovieDto, file?: Express.Multer.File) {
    let posterUrl = createMovieDto.posterUrl;

    if (file) {
      const filename = `poster-${Date.now()}-${file.originalname.replace(/[^a-zA-Z0-9.-]/g, '_')}`;
      posterUrl = await this.storageService.uploadFile('movie-posters', filename, file.buffer, file.mimetype);
    }

    return this.prisma.movie.create({
      data: {
        ...createMovieDto,
        posterUrl,
      },
    });
  }

  async findAllActive(category?: string) {
    const categoryFilter = category?.trim();
    return this.prisma.movie.findMany({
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

    return movie;
  }

  async update(id: number, updateMovieDto: any, file?: Express.Multer.File) {
    let posterUrl = updateMovieDto.posterUrl;

    if (file) {
      const filename = `poster-${Date.now()}-${file.originalname.replace(/[^a-zA-Z0-9.-]/g, '_')}`;
      posterUrl = await this.storageService.uploadFile('movie-posters', filename, file.buffer, file.mimetype);
    }

    const data = { ...updateMovieDto };
    if (posterUrl) {
      data.posterUrl = posterUrl;
    }

    return this.prisma.movie.update({
      where: { id },
      data,
    });
  }

  async remove(id: number) {
    return this.prisma.movie.delete({
      where: { id },
    });
  }
}
