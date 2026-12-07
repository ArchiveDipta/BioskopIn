import { z } from 'zod';
export declare const VerifyPaymentSchema: z.ZodObject<{
    status: z.ZodEnum<{
        SUCCESS: "SUCCESS";
        FAILED: "FAILED";
        CANCELLED: "CANCELLED";
    }>;
}, z.core.$strip>;
declare const VerifyPaymentDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    status: z.ZodEnum<{
        SUCCESS: "SUCCESS";
        FAILED: "FAILED";
        CANCELLED: "CANCELLED";
    }>;
}, z.core.$strip>, false>;
export declare class VerifyPaymentDto extends VerifyPaymentDto_base {
}
export {};
