import { Controller, Get, Param, Res } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { StorageService } from './storage.service';

@ApiTags('Media Uploads')
@Controller('uploads')
export class UploadsController {
  constructor(private readonly storageService: StorageService) {}

  @Get(':filename')
  @ApiOperation({ summary: 'Mengambil file gambar yang diupload (Poster Film / Foto Profil)' })
  async getFile(@Param('filename') filename: string, @Res() res: any) {
    const file = await this.storageService.getFile(filename);
    res.setHeader('Content-Type', file.mimeType);
    res.setHeader('Cache-Control', 'public, max-age=31536000');
    return res.send(Buffer.from(file.data));
  }
}
