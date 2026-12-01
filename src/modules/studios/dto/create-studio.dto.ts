import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export const StudioSchema = z.object({
  cinemaId: z.coerce.number().int(),
  name: z.string().min(1, 'Nama studio wajib diisi'),
  movieTitle: z.string().optional(),
  rows: z.coerce.number().int().min(1).max(26, 'Maksimal 26 baris (A-Z)'),
  seatsPerRow: z.coerce.number().int().min(1).max(50, 'Maksimal 50 kursi per baris'),
});

export class CreateStudioDto extends createZodDto(StudioSchema) {}
