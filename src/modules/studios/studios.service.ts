import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateStudioDto } from './dto/create-studio.dto';
import { UpdateStudioDto } from './dto/update-studio.dto';
import { STUDIO_SHOWTIMES_INCLUDE, formatStudioWithMovieTitle } from './studio.utils';

@Injectable()
export class StudiosService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createStudioDto: CreateStudioDto) {
    const { cinemaId, name, movieTitle, rows, seatsPerRow } = createStudioDto;
    const totalCapacity = rows * seatsPerRow;
    const normalizedMovieTitle = movieTitle?.trim() || null;

    const cinema = await this.prisma.cinema.findUnique({ where: { id: cinemaId } });
    if (!cinema) {
      throw new NotFoundException('Bioskop tidak ditemukan');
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

      const seatsData: { studioId: number; row: string; number: number }[] = [];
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

  async findAll(cinemaId?: number, movieTitle?: string) {
    const normalizedFilter = movieTitle?.trim();
    const where: any = {};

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
        ...STUDIO_SHOWTIMES_INCLUDE,
      },
    });

    return studios.map(formatStudioWithMovieTitle);
  }

  async findOne(id: number) {
    const studio = await this.prisma.studio.findUnique({
      where: { id },
      include: {
        seats: true,
        ...STUDIO_SHOWTIMES_INCLUDE,
      },
    });

    if (!studio) throw new NotFoundException('Studio tidak ditemukan');
    return formatStudioWithMovieTitle(studio);
  }

  async update(id: number, updateStudioDto: UpdateStudioDto) {
    const existing = await this.prisma.studio.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Studio tidak ditemukan');

    if (updateStudioDto.cinemaId !== undefined) {
      const cinema = await this.prisma.cinema.findUnique({
        where: { id: updateStudioDto.cinemaId },
      });
      if (!cinema) throw new NotFoundException('Bioskop tidak ditemukan');
    }

    const data: any = {};
    if (updateStudioDto.cinemaId !== undefined) data.cinemaId = updateStudioDto.cinemaId;
    if (updateStudioDto.name !== undefined) data.name = updateStudioDto.name;
    if (updateStudioDto.movieTitle !== undefined) {
      data.movieTitle = updateStudioDto.movieTitle?.trim() || null;
    }

    const updated = await this.prisma.studio.update({
      where: { id },
      data,
      include: STUDIO_SHOWTIMES_INCLUDE,
    });

    return formatStudioWithMovieTitle(updated);
  }

  async remove(id: number) {
    const existing = await this.prisma.studio.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Studio tidak ditemukan');

    return this.prisma.$transaction(async (tx) => {
      await tx.seat.deleteMany({ where: { studioId: id } });
      return tx.studio.delete({ where: { id } });
    });
  }
}
