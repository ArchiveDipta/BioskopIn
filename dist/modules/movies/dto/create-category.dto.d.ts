import { z } from 'zod';
export declare const CategorySchema: z.ZodObject<{
    name: z.ZodString;
}, z.core.$strip>;
declare const CreateCategoryDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    name: z.ZodString;
}, z.core.$strip>, false>;
export declare class CreateCategoryDto extends CreateCategoryDto_base {
}
export {};
