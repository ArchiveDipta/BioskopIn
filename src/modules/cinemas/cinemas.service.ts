import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateCinemaDto } from './dto/create-cinema.dto';
import { STUDIO_SHOWTIMES_INCLUDE, formatStudioWithMovieTitle } from '../studios/studio.utils';

@Injectable()
export class CinemasService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createCinemaDto: CreateCinemaDto) {
    return this.prisma.cinema.create({
      data: createCinemaDto,
    });
  }

  async findAll(city?: string) {
    const cinemas = await this.prisma.cinema.findMany({
      where: city ? { city } : undefined,
      include: {
        studios: {
          include: STUDIO_SHOWTIMES_INCLUDE,
        },
      },
    });

    return cinemas.map((cinema) => ({
      ...cinema,
      studios: cinema.studios.map(formatStudioWithMovieTitle),
    }));
  }

  async findOne(id: number) {
    const cinema = await this.prisma.cinema.findUnique({
      where: { id },
      include: {
        studios: {
          include: STUDIO_SHOWTIMES_INCLUDE,
        },
      },
    });

    if (!cinema) return null;

    return {
      ...cinema,
      studios: cinema.studios.map(formatStudioWithMovieTitle),
    };
  }

  async remove(id: number) {
    return this.prisma.cinema.delete({
      where: { id },
    });
  }
}
