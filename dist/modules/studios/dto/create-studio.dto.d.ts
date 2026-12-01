import { z } from 'zod';
export declare const StudioSchema: z.ZodObject<{
    cinemaId: z.ZodCoercedNumber<unknown>;
    name: z.ZodString;
    movieTitle: z.ZodOptional<z.ZodString>;
    rows: z.ZodCoercedNumber<unknown>;
    seatsPerRow: z.ZodCoercedNumber<unknown>;
}, z.core.$strip>;
declare const CreateStudioDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    cinemaId: z.ZodCoercedNumber<unknown>;
    name: z.ZodString;
    movieTitle: z.ZodOptional<z.ZodString>;
    rows: z.ZodCoercedNumber<unknown>;
    seatsPerRow: z.ZodCoercedNumber<unknown>;
}, z.core.$strip>, false>;
export declare class CreateStudioDto extends CreateStudioDto_base {
}
export {};
