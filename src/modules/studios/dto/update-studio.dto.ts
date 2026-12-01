import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

const timeStringSchema = z
  .string()
  .regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Format jam penayangan harus HH:mm (contoh: 11:00)');

export const UpdateStudioSchema = z.object({
  cinemaId: z.coerce.number().int().optional(),
  movieId: z.coerce.number().int().positive().nullable().optional(),
  name: z.string().min(1, 'Nama studio wajib diisi').optional(),
  movieTitle: z.string().nullable().optional(),
  rows: z.coerce.number().int().min(1).max(26, 'Maksimal 26 baris (A-Z)').optional(),
  seatsPerRow: z.coerce.number().int().min(1).max(50, 'Maksimal 50 kursi per baris').optional(),
  screeningTimes: z.array(timeStringSchema).nullable().optional(),
  startDate: z.string().nullable().optional(),
  endDate: z.string().nullable().optional(),
});

export class UpdateStudioDto extends createZodDto(UpdateStudioSchema) {}
