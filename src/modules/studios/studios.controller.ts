import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Query, ParseIntPipe } from '@nestjs/common';
import { StudiosService } from './studios.service';
import { CreateStudioDto } from './dto/create-studio.dto';
import { UpdateStudioDto } from './dto/update-studio.dto';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { Roles } from 'src/common/decorators/roles.decorator';

@ApiTags('Studios')
@Controller('studios')
export class StudiosController {
  constructor(private readonly studiosService: StudiosService) {}

  @Post()
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiOperation({
    summary: 'Membuat studio baru, kursi otomatis, jadwal penayangan, & masa tayang (Khusus Admin)',
  })
  create(@Body() createStudioDto: CreateStudioDto) {
    return this.studiosService.create(createStudioDto);
  }

  @Get()
  @ApiOperation({ summary: 'Melihat semua studio beserta film, jadwal penayangan, & masa tayang' })
  @ApiQuery({ name: 'cinemaId', required: false, description: 'Filter berdasarkan ID Bioskop' })
  @ApiQuery({ name: 'movieTitle', required: false, description: 'Filter berdasarkan judul film yang ditampilkan' })
  findAll(
    @Query('cinemaId', new ParseIntPipe({ optional: true })) cinemaId?: number,
    @Query('movieTitle') movieTitle?: string,
  ) {
    return this.studiosService.findAll(cinemaId, movieTitle);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Melihat detail studio, kursi, film tayangan, jadwal penayangan, & masa tayang' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.studiosService.findOne(id);
  }

  @Patch(':id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiOperation({
    summary: 'Mengubah data studio (judul film, jadwal penayangan, masa tayang, tata letak kursi) (Khusus Admin)',
  })
  update(@Param('id', ParseIntPipe) id: number, @Body() updateStudioDto: UpdateStudioDto) {
    return this.studiosService.update(id, updateStudioDto);
  }

  @Delete(':id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Menghapus studio beserta kursinya (Khusus Admin)' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.studiosService.remove(id);
  }
}
