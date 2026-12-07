import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { PrismaService } from 'src/prisma/prisma.service';

const ALLOWED_IMAGE_MIME_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/gif',
]);

@Injectable()
export class StorageService {
  private supabase: SupabaseClient;

  constructor(private readonly prisma: PrismaService) {
    this.supabase = createClient(
      process.env.SUPABASE_URL || 'https://dummy.supabase.co',
      process.env.SUPABASE_KEY || 'dummy_key',
    );
  }

  validateImageFile(file: Express.Multer.File) {
    if (!file || !file.buffer || file.buffer.length === 0) {
      throw new BadRequestException('File gambar wajib diisi');
    }
    if (!ALLOWED_IMAGE_MIME_TYPES.has(file.mimetype?.toLowerCase())) {
      throw new BadRequestException(
        'Format file tidak didukung. Gunakan JPG, PNG, WEBP, atau GIF',
      );
    }
    if (file.size > 5 * 1024 * 1024) {
      throw new BadRequestException('Ukuran file maksimal 5MB');
    }
  }

  async uploadFile(
    bucket: string,
    path: string,
    fileBuffer: Buffer,
    mimeType: string,
    baseUrl?: string,
  ): Promise<string> {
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
    } catch (e) {
      console.warn('Supabase upload error, storing image in database storage:', e);
    }

    // Persistent fallback: store uploaded bytes in MySQL MediaFile and serve via /uploads/:filename
    const safeFilename = path.split('/').pop()!.replace(/[^a-zA-Z0-9._-]/g, '_');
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

    const resolvedBaseUrl = (
      baseUrl ||
      process.env.APP_URL ||
      'https://bioskopin-production.up.railway.app'
    ).replace(/\/$/, '');

    return `${resolvedBaseUrl}/uploads/${safeFilename}`;
  }

  async getFile(filename: string) {
    const file = await this.prisma.mediaFile.findUnique({
      where: { filename },
    });
    if (!file) {
      throw new NotFoundException('File tidak ditemukan');
    }
    return file;
  }
}
