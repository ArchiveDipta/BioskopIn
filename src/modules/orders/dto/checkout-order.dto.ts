import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

const parseSeatIds = (val: unknown) => {
  if (Array.isArray(val)) return val;
  if (typeof val === 'string') {
    const trimmed = val.trim();
    if (trimmed.startsWith('[')) {
      try {
        return JSON.parse(trimmed);
      } catch {
        return val;
      }
    }
    return trimmed
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return val;
};

const CheckoutSchema = z.object({
  showtimeId: z.coerce.number().int(),
  seatIds: z.preprocess(
    parseSeatIds,
    z
      .array(z.coerce.number().int())
      .min(1, 'Pilih minimal 1 kursi')
      .refine((items) => new Set(items).size === items.length, {
        message: 'Terdapat duplikasi kursi',
      }),
  ),
  picture: z.string().optional(),
});

export class CheckoutDto extends createZodDto(CheckoutSchema) {}
