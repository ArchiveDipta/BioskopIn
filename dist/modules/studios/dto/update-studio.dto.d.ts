import { z } from 'zod';
export declare const UpdateStudioSchema: z.ZodObject<{
    cinemaId: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    movieId: z.ZodOptional<z.ZodNullable<z.ZodCoercedNumber<unknown>>>;
    name: z.ZodOptional<z.ZodString>;
    movieTitle: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    rows: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    seatsPerRow: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    screeningTimes: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
    startDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    endDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
declare const UpdateStudioDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    cinemaId: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    movieId: z.ZodOptional<z.ZodNullable<z.ZodCoercedNumber<unknown>>>;
    name: z.ZodOptional<z.ZodString>;
    movieTitle: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    rows: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    seatsPerRow: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    screeningTimes: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
    startDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    endDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>, false>;
export declare class UpdateStudioDto extends UpdateStudioDto_base {
}
export {};
