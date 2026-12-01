import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

const timeStringSchema = z
  .string()
  .regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Format jam penayangan harus HH:mm (contoh: 11:00)');

export const StudioSchema = z.object({
  cinemaId: z.coerce.number().int(),
  movieId: z.coerce.number().int().positive().optional(),
  name: z.string().min(1, 'Nama studio wajib diisi'),
  movieTitle: z.string().optional(),
  rows: z.coerce.number().int().min(1).max(26, 'Maksimal 26 baris (A-Z)'),
  seatsPerRow: z.coerce.number().int().min(1).max(50, 'Maksimal 50 kursi per baris'),
  screeningTimes: z.array(timeStringSchema).optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
});

export class CreateStudioDto extends createZodDto(StudioSchema) {}
