"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const bcrypt = __importStar(require("bcryptjs"));
const prisma_service_1 = require("../../prisma/prisma.service");
const storage_service_1 = require("../storage/storage.service");
const USER_SAFE_SELECT = {
    id: true,
    name: true,
    email: true,
    emailVerified: true,
    image: true,
    role: true,
};
let UsersService = class UsersService {
    prisma;
    storageService;
    constructor(prisma, storageService) {
        this.prisma = prisma;
        this.storageService = storageService;
    }
    async getProfile(userId) {
        const user = await this.prisma.user.findUnique({
            where: { id: userId },
            select: {
                ...USER_SAFE_SELECT,
                password: true,
            },
        });
        if (!user) {
            throw new common_1.NotFoundException('User tidak ditemukan');
        }
        const { password, ...safeUser } = user;
        return {
            ...safeUser,
            hasPassword: Boolean(password),
        };
    }
    async findAll() {
        return this.prisma.user.findMany({
            select: USER_SAFE_SELECT,
            orderBy: { id: 'asc' },
        });
    }
    async findOne(targetId, currentUser) {
        if (currentUser.role !== 'ADMIN' && currentUser.id !== targetId) {
            throw new common_1.ForbiddenException('Anda tidak berhak melihat profil user ini');
        }
        return this.getProfile(targetId);
    }
    async updateUser(targetId, currentUser, updateUserDto, file, baseUrl) {
        if (currentUser.role !== 'ADMIN' && currentUser.id !== targetId) {
            throw new common_1.ForbiddenException('Anda tidak berhak mengubah profil user ini');
        }
        const existing = await this.prisma.user.findUnique({ where: { id: targetId } });
        if (!existing) {
            throw new common_1.NotFoundException('User tidak ditemukan');
        }
        const data = {};
        if (updateUserDto.name !== undefined) {
            const trimmedName = updateUserDto.name.trim();
            if (!trimmedName) {
                throw new common_1.BadRequestException('Nama tidak boleh kosong');
            }
            data.name = trimmedName;
        }
        if (updateUserDto.email !== undefined) {
            const normalizedEmail = updateUserDto.email.trim().toLowerCase();
            if (normalizedEmail !== existing.email?.toLowerCase()) {
                const emailTaken = await this.prisma.user.findUnique({
                    where: { email: normalizedEmail },
                });
                if (emailTaken && emailTaken.id !== targetId) {
                    throw new common_1.ConflictException('Email sudah digunakan oleh akun lain');
                }
            }
            data.email = normalizedEmail;
        }
        if (updateUserDto.image !== undefined) {
            const trimmedImage = updateUserDto.image.trim();
            data.image = trimmedImage || null;
        }
        if (file) {
            this.storageService.validateImageFile(file);
            const filename = `avatar-${targetId}-${Date.now()}-${file.originalname.replace(/[^a-zA-Z0-9.-]/g, '_')}`;
            data.image = await this.storageService.uploadFile('avatars', filename, file.buffer, file.mimetype, baseUrl);
        }
        const updated = await this.prisma.user.update({
            where: { id: targetId },
            data,
            select: USER_SAFE_SELECT,
        });
        return {
            message: 'Profil user berhasil diperbarui',
            user: updated,
        };
    }
    async uploadProfilePhoto(userId, file, baseUrl) {
        const existing = await this.prisma.user.findUnique({ where: { id: userId } });
        if (!existing) {
            throw new common_1.NotFoundException('User tidak ditemukan');
        }
        this.storageService.validateImageFile(file);
        const filename = `avatar-${userId}-${Date.now()}-${file.originalname.replace(/[^a-zA-Z0-9.-]/g, '_')}`;
        const imageUrl = await this.storageService.uploadFile('avatars', filename, file.buffer, file.mimetype, baseUrl);
        const updated = await this.prisma.user.update({
            where: { id: userId },
            data: { image: imageUrl },
            select: USER_SAFE_SELECT,
        });
        return {
            message: 'Foto profil berhasil diupload',
            imageUrl,
            user: updated,
        };
    }
    async changePassword(userId, changePasswordDto) {
        const { currentPassword, newPassword, confirmPassword } = changePasswordDto;
        if (confirmPassword !== undefined && confirmPassword !== newPassword) {
            throw new common_1.BadRequestException('Konfirmasi password tidak cocok dengan password baru');
        }
        const user = await this.prisma.user.findUnique({ where: { id: userId } });
        if (!user) {
            throw new common_1.NotFoundException('User tidak ditemukan');
        }
        if (user.password) {
            if (!currentPassword) {
                throw new common_1.BadRequestException('Password lama (currentPassword) wajib diisi');
            }
            const isMatch = await bcrypt.compare(currentPassword, user.password);
            if (!isMatch) {
                throw new common_1.UnauthorizedException('Password lama salah');
            }
        }
        const salt = await bcrypt.genSalt();
        const hashedPassword = await bcrypt.hash(newPassword, salt);
        await this.prisma.user.update({
            where: { id: userId },
            data: { password: hashedPassword },
        });
        return {
            message: 'Password berhasil diperbarui',
        };
    }
    async remove(id) {
        const existing = await this.prisma.user.findUnique({ where: { id } });
        if (!existing) {
            throw new common_1.NotFoundException('User tidak ditemukan');
        }
        await this.prisma.user.delete({ where: { id } });
        return {
            message: 'User berhasil dihapus',
        };
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        storage_service_1.StorageService])
], UsersService);
//# sourceMappingURL=users.service.js.map