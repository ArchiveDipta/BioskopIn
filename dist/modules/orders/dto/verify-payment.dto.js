"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VerifyPaymentDto = exports.VerifyPaymentSchema = void 0;
const nestjs_zod_1 = require("nestjs-zod");
const zod_1 = require("zod");
exports.VerifyPaymentSchema = zod_1.z.object({
    status: zod_1.z.enum(['SUCCESS', 'FAILED', 'CANCELLED']),
});
class VerifyPaymentDto extends (0, nestjs_zod_1.createZodDto)(exports.VerifyPaymentSchema) {
}
exports.VerifyPaymentDto = VerifyPaymentDto;
//# sourceMappingURL=verify-payment.dto.js.map