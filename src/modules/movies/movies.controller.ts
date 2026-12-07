import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  Req,
  UseGuards,
  UseInterceptors,
  UploadedFile,
  UploadedFiles,
  ParseIntPipe,
} from '@nestjs/common';
import { FileInterceptor, AnyFilesInterceptor } from '@nestjs/platform-express';
import { MoviesService } from './movies.service';
import { CreateMovieDto } from './dto/create-movie.dto';
import { UpdateMovieDto } from './dto/update-movie.dto';
import { CreateCategoryDto } from './dto/create-category.dto';
import {
  ApiTags,
  ApiBearerAuth,
  ApiOperation,
  ApiConsumes,
  ApiQuery,
  ApiBody,
} from '@nestjs/swagger';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { Roles } from 'src/common/decorators/roles.decorator';
import { getRequestBaseUrl } from 'src/common/utils/request.util';

@ApiTags('Movies')
@Controller('movies')
export class MoviesController {
  constructor(private readonly moviesService: MoviesService) {}

  @Post()
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @UseInterceptors(FileInterceptor('poster', { limits: { fileSize: 5 * 1024 * 1024 } }))
  @ApiConsumes('application/json', 'multipart/form-data')
  @ApiOperation({ summary: 'Menambahkan film baru & upload poster (Khusus Admin)' })
  create(
    @Body() createMovieDto: CreateMovieDto,
    @UploadedFile() file: Express.Multer.File | undefined,
    @Req() req: any,
  ) {
    return this.moviesService.create(createMovieDto, file, getRequestBaseUrl(req));
  }

  @Get('categories')
  @ApiOperation({ summary: 'Melihat daftar kategori film yang tersedia (contoh: Aksi, Horor, Fiksi) (Publik)' })
  getCategories() {
    return this.moviesService.getCategories();
  }

  @Post('categories')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Menambahkan kategori film baru (Khusus Admin)' })
  createCategory(@Body() createCategoryDto: CreateCategoryDto) {
    return this.moviesService.createCategory(createCategoryDto);
  }

  @Delete('categories/:id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Menghapus kategori film (Khusus Admin)' })
  removeCategory(@Param('id', ParseIntPipe) id: number) {
    return this.moviesService.removeCategory(id);
  }

  @Get()
  @ApiOperation({ summary: 'Melihat semua film aktif dengan filter kategori opsional (Publik)' })
  @ApiQuery({ name: 'category', required: false, description: 'Filter berdasarkan kategori film (contoh: Aksi, Horor, Fiksi)' })
  findAll(@Query('category') category?: string) {
    return this.moviesService.findAllActive(category);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Melihat detail film beserta jadwal tayangnya (Publik)' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.moviesService.findOne(id);
  }

  @Post(':id/poster')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @UseInterceptors(AnyFilesInterceptor({ limits: { fileSize: 5 * 1024 * 1024 } }))
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        poster: { type: 'string', format: 'binary', description: 'File gambar poster (JPG/PNG/WEBP, maks 5MB)' },
      },
      required: ['poster'],
    },
  })
  @ApiOperation({ summary: 'Upload gambar poster film secara langsung (Khusus Admin)' })
  uploadPoster(
    @Param('id', ParseIntPipe) id: number,
    @UploadedFiles() files: Express.Multer.File[],
    @Req() req: any,
  ) {
    return this.moviesService.uploadPoster(id, files?.[0], getRequestBaseUrl(req));
  }

  @Patch(':id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @UseInterceptors(FileInterceptor('poster', { limits: { fileSize: 5 * 1024 * 1024 } }))
  @ApiConsumes('application/json', 'multipart/form-data')
  @ApiOperation({ summary: 'Mengubah data film & update poster (Khusus Admin)' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateMovieDto: UpdateMovieDto,
    @UploadedFile() file: Express.Multer.File | undefined,
    @Req() req: any,
  ) {
    return this.moviesService.update(id, updateMovieDto, file, getRequestBaseUrl(req));
  }

  @Delete(':id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Menghapus film (Khusus Admin)' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.moviesService.remove(id);
  }
}
