import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export const VerifyPaymentSchema = z.object({
  status: z.enum(['SUCCESS', 'FAILED', 'CANCELLED']),
});

export class VerifyPaymentDto extends createZodDto(VerifyPaymentSchema) {}
