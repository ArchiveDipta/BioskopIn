import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export const CategorySchema = z.object({
  name: z.string().min(1, 'Nama kategori wajib diisi'),
});

export class CreateCategoryDto extends createZodDto(CategorySchema) {}
