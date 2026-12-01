"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateStudioDto = exports.UpdateStudioSchema = void 0;
const nestjs_zod_1 = require("nestjs-zod");
const zod_1 = require("zod");
const timeStringSchema = zod_1.z
    .string()
    .regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Format jam penayangan harus HH:mm (contoh: 11:00)');
exports.UpdateStudioSchema = zod_1.z.object({
    cinemaId: zod_1.z.coerce.number().int().optional(),
    movieId: zod_1.z.coerce.number().int().positive().nullable().optional(),
    name: zod_1.z.string().min(1, 'Nama studio wajib diisi').optional(),
    movieTitle: zod_1.z.string().nullable().optional(),
    rows: zod_1.z.coerce.number().int().min(1).max(26, 'Maksimal 26 baris (A-Z)').optional(),
    seatsPerRow: zod_1.z.coerce.number().int().min(1).max(50, 'Maksimal 50 kursi per baris').optional(),
    screeningTimes: zod_1.z.array(timeStringSchema).nullable().optional(),
    startDate: zod_1.z.string().nullable().optional(),
    endDate: zod_1.z.string().nullable().optional(),
});
class UpdateStudioDto extends (0, nestjs_zod_1.createZodDto)(exports.UpdateStudioSchema) {
}
exports.UpdateStudioDto = UpdateStudioDto;
//# sourceMappingURL=update-studio.dto.js.map