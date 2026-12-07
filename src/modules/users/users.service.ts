import {
  Injectable,
  NotFoundException,
  ConflictException,
  UnauthorizedException,
  BadRequestException,
  ForbiddenException,
} from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import { PrismaService } from 'src/prisma/prisma.service';
import { StorageService } from 'src/modules/storage/storage.service';
import { UpdateUserDto } from './dto/update-user.dto';
import { ChangePasswordDto } from './dto/change-password.dto';

const USER_SAFE_SELECT = {
  id: true,
  name: true,
  email: true,
  emailVerified: true,
  image: true,
  role: true,
};

@Injectable()
export class UsersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly storageService: StorageService,
  ) {}

  async getProfile(userId: number) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        ...USER_SAFE_SELECT,
        password: true,
      },
    });

    if (!user) {
      throw new NotFoundException('User tidak ditemukan');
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

  async findOne(targetId: number, currentUser: any) {
    if (currentUser.role !== 'ADMIN' && currentUser.id !== targetId) {
      throw new ForbiddenException('Anda tidak berhak melihat profil user ini');
    }
    return this.getProfile(targetId);
  }

  async updateUser(
    targetId: number,
    currentUser: any,
    updateUserDto: UpdateUserDto,
    file?: Express.Multer.File,
    baseUrl?: string,
  ) {
    if (currentUser.role !== 'ADMIN' && currentUser.id !== targetId) {
      throw new ForbiddenException('Anda tidak berhak mengubah profil user ini');
    }

    const existing = await this.prisma.user.findUnique({ where: { id: targetId } });
    if (!existing) {
      throw new NotFoundException('User tidak ditemukan');
    }

    const data: any = {};

    if (updateUserDto.name !== undefined) {
      const trimmedName = updateUserDto.name.trim();
      if (!trimmedName) {
        throw new BadRequestException('Nama tidak boleh kosong');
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
          throw new ConflictException('Email sudah digunakan oleh akun lain');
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
      data.image = await this.storageService.uploadFile(
        'avatars',
        filename,
        file.buffer,
        file.mimetype,
        baseUrl,
      );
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

  async uploadProfilePhoto(
    userId: number,
    file: Express.Multer.File,
    baseUrl?: string,
  ) {
    const existing = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!existing) {
      throw new NotFoundException('User tidak ditemukan');
    }

    this.storageService.validateImageFile(file);
    const filename = `avatar-${userId}-${Date.now()}-${file.originalname.replace(/[^a-zA-Z0-9.-]/g, '_')}`;
    const imageUrl = await this.storageService.uploadFile(
      'avatars',
      filename,
      file.buffer,
      file.mimetype,
      baseUrl,
    );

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

  async changePassword(userId: number, changePasswordDto: ChangePasswordDto) {
    const { currentPassword, newPassword, confirmPassword } = changePasswordDto;

    if (confirmPassword !== undefined && confirmPassword !== newPassword) {
      throw new BadRequestException('Konfirmasi password tidak cocok dengan password baru');
    }

    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException('User tidak ditemukan');
    }

    if (user.password) {
      if (!currentPassword) {
        throw new BadRequestException('Password lama (currentPassword) wajib diisi');
      }
      const isMatch = await bcrypt.compare(currentPassword, user.password);
      if (!isMatch) {
        throw new UnauthorizedException('Password lama salah');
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

  async remove(id: number) {
    const existing = await this.prisma.user.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException('User tidak ditemukan');
    }
    await this.prisma.user.delete({ where: { id } });
    return {
      message: 'User berhasil dihapus',
    };
  }
}
