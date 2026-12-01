import { z } from 'zod';
export declare const UpdateStudioSchema: z.ZodObject<{
    cinemaId: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    name: z.ZodOptional<z.ZodString>;
    movieTitle: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
declare const UpdateStudioDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    cinemaId: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    name: z.ZodOptional<z.ZodString>;
    movieTitle: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>, false>;
export declare class UpdateStudioDto extends UpdateStudioDto_base {
}
export {};
