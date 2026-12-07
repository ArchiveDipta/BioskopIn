import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export const UpdateUserSchema = z.object({
  name: z.string().min(1, 'Nama tidak boleh kosong').optional(),
  email: z.string().email('Format email tidak valid').optional(),
  image: z.string().url('URL foto tidak valid').optional().or(z.literal('')),
});

export class UpdateUserDto extends createZodDto(UpdateUserSchema) {}
