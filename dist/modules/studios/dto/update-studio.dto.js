"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateStudioDto = exports.UpdateStudioSchema = void 0;
const nestjs_zod_1 = require("nestjs-zod");
const zod_1 = require("zod");
exports.UpdateStudioSchema = zod_1.z.object({
    cinemaId: zod_1.z.coerce.number().int().optional(),
    name: zod_1.z.string().min(1, 'Nama studio wajib diisi').optional(),
    movieTitle: zod_1.z.string().nullable().optional(),
});
class UpdateStudioDto extends (0, nestjs_zod_1.createZodDto)(exports.UpdateStudioSchema) {
}
exports.UpdateStudioDto = UpdateStudioDto;
//# sourceMappingURL=update-studio.dto.js.map