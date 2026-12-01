import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export const UpdateStudioSchema = z.object({
  cinemaId: z.coerce.number().int().optional(),
  name: z.string().min(1, 'Nama studio wajib diisi').optional(),
  movieTitle: z.string().nullable().optional(),
});

export class UpdateStudioDto extends createZodDto(UpdateStudioSchema) {}
