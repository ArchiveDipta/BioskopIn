"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChangePasswordDto = exports.ChangePasswordSchema = void 0;
const nestjs_zod_1 = require("nestjs-zod");
const zod_1 = require("zod");
exports.ChangePasswordSchema = zod_1.z.object({
    currentPassword: zod_1.z.string().optional(),
    newPassword: zod_1.z.string().min(6, 'Password baru minimal 6 karakter'),
    confirmPassword: zod_1.z.string().min(6, 'Konfirmasi password minimal 6 karakter').optional(),
});
class ChangePasswordDto extends (0, nestjs_zod_1.createZodDto)(exports.ChangePasswordSchema) {
}
exports.ChangePasswordDto = ChangePasswordDto;
//# sourceMappingURL=change-password.dto.js.map