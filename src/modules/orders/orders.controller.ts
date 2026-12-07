import {
  Controller,
  Get,
  Post,
  Body,
  Req,
  Param,
  Patch,
  Delete,
  UseGuards,
  UseInterceptors,
  UploadedFiles,
  ParseIntPipe,
} from '@nestjs/common';
import { AnyFilesInterceptor } from '@nestjs/platform-express';
import { OrdersService } from './orders.service';
import { CheckoutDto } from './dto/checkout-order.dto';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto';
import { VerifyTicketDto } from './dto/verify-ticket.dto';
import { VerifyPaymentDto } from './dto/verify-payment.dto';
import {
  ApiTags,
  ApiOperation,
  ApiBearerAuth,
  ApiConsumes,
  ApiBody,
} from '@nestjs/swagger';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { Roles } from 'src/common/decorators/roles.decorator';
import { getRequestBaseUrl } from 'src/common/utils/request.util';

@ApiTags('Orders')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  @UseInterceptors(AnyFilesInterceptor({ limits: { fileSize: 5 * 1024 * 1024 } }))
  @ApiConsumes('multipart/form-data', 'application/json')
  @ApiBody({
    schema: {
      type: 'object',
      required: ['showtimeId', 'seatIds'],
      properties: {
        showtimeId: { type: 'integer', example: 1 },
        seatIds: {
          type: 'array',
          items: { type: 'integer' },
          example: [1, 2],
        },
        picture: {
          type: 'string',
          format: 'binary',
          description: 'Foto bukti pembayaran (JPG/PNG/WEBP/GIF, maks 5MB) atau URL gambar',
        },
      },
    },
  })
  @ApiOperation({
    summary: 'Membuat pesanan tiket baru dengan foto bukti pembayaran (Checkout)',
  })
  checkout(
    @Body() checkoutDto: CheckoutDto,
    @UploadedFiles() files: Express.Multer.File[] | undefined,
    @Req() req: any,
  ) {
    return this.ordersService.checkout(
      req.user.id,
      checkoutDto,
      files?.[0],
      getRequestBaseUrl(req),
    );
  }

  @Post(':id/payment-proof')
  @UseInterceptors(AnyFilesInterceptor({ limits: { fileSize: 5 * 1024 * 1024 } }))
  @ApiConsumes('multipart/form-data', 'application/json')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        picture: {
          type: 'string',
          format: 'binary',
          description: 'Foto bukti pembayaran (JPG/PNG/WEBP/GIF, maks 5MB)',
        },
      },
      required: ['picture'],
    },
  })
  @ApiOperation({
    summary: 'Upload / perbarui foto bukti pembayaran untuk pesanan yang masih PENDING',
  })
  uploadPaymentProof(
    @Param('id', ParseIntPipe) id: number,
    @UploadedFiles() files: Express.Multer.File[] | undefined,
    @Body('picture') pictureUrl: string | undefined,
    @Req() req: any,
  ) {
    return this.ordersService.uploadPaymentProof(
      id,
      req.user,
      files?.[0],
      pictureUrl,
      getRequestBaseUrl(req),
    );
  }

  @Post(':id/pay')
  @UseInterceptors(AnyFilesInterceptor({ limits: { fileSize: 5 * 1024 * 1024 } }))
  @ApiConsumes('multipart/form-data', 'application/json')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        picture: {
          type: 'string',
          format: 'binary',
          description: 'Foto bukti pembayaran (JPG/PNG/WEBP/GIF, maks 5MB)',
        },
      },
      required: ['picture'],
    },
  })
  @ApiOperation({
    summary: 'Upload foto bukti pembayaran pesanan (menunggu verifikasi admin)',
  })
  payWithProof(
    @Param('id', ParseIntPipe) id: number,
    @UploadedFiles() files: Express.Multer.File[] | undefined,
    @Body('picture') pictureUrl: string | undefined,
    @Req() req: any,
  ) {
    return this.ordersService.uploadPaymentProof(
      id,
      req.user,
      files?.[0],
      pictureUrl,
      getRequestBaseUrl(req),
    );
  }

  @Post('verify-ticket')
  @Roles('ADMIN')
  @ApiOperation({
    summary: 'Verifikasi tiket bioskop & check-in penonton oleh staf (Khusus Admin)',
  })
  verifyTicket(@Body() verifyDto: VerifyTicketDto) {
    return this.ordersService.verifyTicket(verifyDto.bookingCode);
  }

  @Get('my-orders')
  @ApiOperation({ summary: 'Mengambil riwayat pesanan milik user yang sedang login' })
  findMyOrders(@Req() req: any) {
    return this.ordersService.findMyOrders(req.user.id);
  }

  @Get('pending')
  @Roles('ADMIN')
  @ApiOperation({
    summary: 'Melihat daftar pesanan PENDING beserta foto bukti pembayaran untuk diverifikasi (Khusus Admin)',
  })
  findPendingOrders() {
    return this.ordersService.findPendingOrders();
  }

  @Get()
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Mengambil seluruh data pesanan beserta bukti pembayaran (Khusus Admin)' })
  findAll() {
    return this.ordersService.findAll();
  }

  @Get(':id/payment-proof')
  @ApiOperation({
    summary: 'Melihat foto bukti pembayaran pesanan (Khusus Admin atau pemilik pesanan)',
  })
  getPaymentProof(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    return this.ordersService.getPaymentProof(id, req.user);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Mengambil detail satu pesanan (Hanya pemilik atau Admin)' })
  findOne(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    return this.ordersService.findOne(id, req.user);
  }

  @Get(':id/qrcode')
  @ApiOperation({ summary: 'Mendapatkan QR Code E-Ticket (Setelah diverifikasi Admin)' })
  getQrCode(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    return this.ordersService.generateQrCode(id, req.user);
  }

  @Patch(':id/verify-payment')
  @Roles('ADMIN')
  @ApiOperation({
    summary: 'Verifikasi bukti pembayaran pesanan oleh Admin (SUCCESS / FAILED / CANCELLED)',
  })
  verifyPayment(
    @Param('id', ParseIntPipe) id: number,
    @Body() verifyDto: VerifyPaymentDto,
  ) {
    return this.ordersService.updateStatus(id, verifyDto);
  }

  @Patch(':id/status')
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Memperbarui status pesanan (Khusus Admin)' })
  updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateOrderStatusDto,
  ) {
    return this.ordersService.updateStatus(id, updateDto);
  }

  @Delete(':id')
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Menghapus pesanan secara permanen (Khusus Admin)' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.ordersService.remove(id);
  }
}
