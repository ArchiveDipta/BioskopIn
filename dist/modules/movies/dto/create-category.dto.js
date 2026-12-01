"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateCategoryDto = exports.CategorySchema = void 0;
const nestjs_zod_1 = require("nestjs-zod");
const zod_1 = require("zod");
exports.CategorySchema = zod_1.z.object({
    name: zod_1.z.string().min(1, 'Nama kategori wajib diisi'),
});
class CreateCategoryDto extends (0, nestjs_zod_1.createZodDto)(exports.CategorySchema) {
}
exports.CreateCategoryDto = CreateCategoryDto;
//# sourceMappingURL=create-category.dto.js.map