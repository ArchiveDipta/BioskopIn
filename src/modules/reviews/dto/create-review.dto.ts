import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export const ReviewSchema = z.object({
  rating: z.coerce
    .number()
    .min(1, 'Rating minimal 1.0')
    .max(5, 'Rating maksimal 5.0'),
  comment: z.string().optional(),
});

export class CreateReviewDto extends createZodDto(ReviewSchema) {}
