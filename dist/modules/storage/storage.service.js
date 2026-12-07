"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StorageService = void 0;
const common_1 = require("@nestjs/common");
const supabase_js_1 = require("@supabase/supabase-js");
const prisma_service_1 = require("../../prisma/prisma.service");
const ALLOWED_IMAGE_MIME_TYPES = new Set([
    'image/jpeg',
    'image/jpg',
    'image/png',
    'image/webp',
    'image/gif',
]);
let StorageService = class StorageService {
    prisma;
    supabase;
    constructor(prisma) {
        this.prisma = prisma;
        this.supabase = (0, supabase_js_1.createClient)(process.env.SUPABASE_URL || 'https://dummy.supabase.co', process.env.SUPABASE_KEY || 'dummy_key');
    }
    validateImageFile(file) {
        if (!file || !file.buffer || file.buffer.length === 0) {
            throw new common_1.BadRequestException('File gambar wajib diisi');
        }
        if (!ALLOWED_IMAGE_MIME_TYPES.has(file.mimetype?.toLowerCase())) {
            throw new common_1.BadRequestException('Format file tidak didukung. Gunakan JPG, PNG, WEBP, atau GIF');
        }
        if (file.size > 5 * 1024 * 1024) {
            throw new common_1.BadRequestException('Ukuran file maksimal 5MB');
        }
    }
    async uploadFile(bucket, path, fileBuffer, mimeType, baseUrl) {
        if (process.env.NODE_ENV === 'test') {
            return `https://dummyimage.com/600x400/000/fff&text=${encodeURIComponent(path)}`;
        }
        try {
            const { error } = await this.supabase.storage
                .from(bucket)
                .upload(path, fileBuffer, {
                contentType: mimeType,
                upsert: true,
            });
            if (!error) {
                const { data: publicUrlData } = this.supabase.storage.from(bucket).getPublicUrl(path);
                return publicUrlData.publicUrl;
            }
            console.warn('Supabase upload unavailable, storing image in database storage:', error.message);
        }
        catch (e) {
            console.warn('Supabase upload error, storing image in database storage:', e);
        }
        const safeFilename = path.split('/').pop().replace(/[^a-zA-Z0-9._-]/g, '_');
        await this.prisma.mediaFile.upsert({
            where: { filename: safeFilename },
            create: {
                filename: safeFilename,
                mimeType,
                data: fileBuffer,
            },
            update: {
                mimeType,
                data: fileBuffer,
            },
        });
        const resolvedBaseUrl = (baseUrl ||
            process.env.APP_URL ||
            'https://bioskopin-production.up.railway.app').replace(/\/$/, '');
        return `${resolvedBaseUrl}/uploads/${safeFilename}`;
    }
    async getFile(filename) {
        const file = await this.prisma.mediaFile.findUnique({
            where: { filename },
        });
        if (!file) {
            throw new common_1.NotFoundException('File tidak ditemukan');
        }
        return file;
    }
};
exports.StorageService = StorageService;
exports.StorageService = StorageService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], StorageService);
//# sourceMappingURL=storage.service.js.map