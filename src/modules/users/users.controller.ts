import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Req,
  UseGuards,
  UseInterceptors,
  UploadedFiles,
  ParseIntPipe,
} from '@nestjs/common';
import { AnyFilesInterceptor } from '@nestjs/platform-express';
import {
  ApiTags,
  ApiBearerAuth,
  ApiOperation,
  ApiConsumes,
  ApiBody,
} from '@nestjs/swagger';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { Roles } from 'src/common/decorators/roles.decorator';
import { getRequestBaseUrl } from 'src/common/utils/request.util';
import { UsersService } from './users.service';
import { UpdateUserDto } from './dto/update-user.dto';
import { ChangePasswordDto } from './dto/change-password.dto';

@ApiTags('Users')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('profile')
  @ApiOperation({ summary: 'Melihat profil user yang sedang login' })
  getProfile(@Req() req: any) {
    return this.usersService.getProfile(req.user.id);
  }

  @Patch('profile')
  @UseInterceptors(AnyFilesInterceptor({ limits: { fileSize: 5 * 1024 * 1024 } }))
  @ApiConsumes('application/json', 'multipart/form-data')
  @ApiOperation({ summary: 'Edit profil user (nama, email, atau upload foto profil)' })
  updateProfile(
    @Req() req: any,
    @Body() updateUserDto: UpdateUserDto,
    @UploadedFiles() files?: Express.Multer.File[],
  ) {
    return this.usersService.updateUser(
      req.user.id,
      req.user,
      updateUserDto,
      files?.[0],
      getRequestBaseUrl(req),
    );
  }

  @Post('profile/photo')
  @UseInterceptors(AnyFilesInterceptor({ limits: { fileSize: 5 * 1024 * 1024 } }))
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        photo: {
          type: 'string',
          format: 'binary',
          description: 'File foto profil (JPG/PNG/WEBP, maks 5MB)',
        },
      },
      required: ['photo'],
    },
  })
  @ApiOperation({ summary: 'Upload foto profil user yang sedang login' })
  uploadProfilePhoto(
    @Req() req: any,
    @UploadedFiles() files: Express.Multer.File[],
  ) {
    return this.usersService.uploadProfilePhoto(
      req.user.id,
      files?.[0],
      getRequestBaseUrl(req),
    );
  }

  @Patch('change-password')
  @ApiOperation({ summary: 'Mengganti password user yang sedang login' })
  changePassword(@Req() req: any, @Body() changePasswordDto: ChangePasswordDto) {
    return this.usersService.changePassword(req.user.id, changePasswordDto);
  }

  @Get()
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Melihat seluruh daftar user (Khusus Admin)' })
  findAll() {
    return this.usersService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Melihat detail user berdasarkan ID (Pemilik atau Admin)' })
  findOne(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    return this.usersService.findOne(id, req.user);
  }

  @Patch(':id')
  @UseInterceptors(AnyFilesInterceptor({ limits: { fileSize: 5 * 1024 * 1024 } }))
  @ApiConsumes('application/json', 'multipart/form-data')
  @ApiOperation({ summary: 'Edit user berdasarkan ID (Pemilik atau Admin)' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: any,
    @Body() updateUserDto: UpdateUserDto,
    @UploadedFiles() files?: Express.Multer.File[],
  ) {
    return this.usersService.updateUser(
      id,
      req.user,
      updateUserDto,
      files?.[0],
      getRequestBaseUrl(req),
    );
  }

  @Delete(':id')
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Menghapus user secara permanen (Khusus Admin)' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.remove(id);
  }
}
