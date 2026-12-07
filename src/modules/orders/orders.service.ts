import {
  Injectable,
  ConflictException,
  NotFoundException,
  BadRequestException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { StorageService } from 'src/modules/storage/storage.service';
import { CheckoutDto } from './dto/checkout-order.dto';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto';
import * as QRCode from 'qrcode';

const ORDER_TICKETS_INCLUDE = {
  tickets: {
    include: {
      seat: true,
      showtime: {
        include: {
          movie: true,
          studio: { include: { cinema: true } },
        },
      },
    },
  },
};

@Injectable()
export class OrdersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly storageService: StorageService,
  ) {}

  private generateBookingCode() {
    return Math.random().toString(36).substring(2, 10).toUpperCase();
  }

  private async resolvePictureUrl(
    file?: Express.Multer.File,
    pictureUrl?: string,
    baseUrl?: string,
  ): Promise<string | null> {
    if (file) {
      this.storageService.validateImageFile(file);
      const filename = `proof-${Date.now()}-${file.originalname.replace(/[^a-zA-Z0-9.-]/g, '_')}`;
      return this.storageService.uploadFile(
        'payment-proofs',
        filename,
        file.buffer,
        file.mimetype,
        baseUrl,
      );
    }

    const trimmed = pictureUrl?.trim();
    return trimmed ? trimmed : null;
  }

  async checkout(
    userId: number,
    checkoutDto: CheckoutDto,
    file?: Express.Multer.File,
    baseUrl?: string,
  ) {
    const { showtimeId, seatIds } = checkoutDto;
    const picture = await this.resolvePictureUrl(file, checkoutDto.picture, baseUrl);

    try {
      const order = await this.prisma.$transaction(async (tx) => {
        const showtime = await tx.showtime.findUnique({
          where: { id: showtimeId },
        });

        if (!showtime) {
          throw new NotFoundException('Jadwal tayang tidak ditemukan');
        }

        // Validasi: pastikan semua kursi yang dipilih terdaftar di studio jadwal ini
        const validSeats = await tx.seat.findMany({
          where: {
            id: { in: seatIds },
            studioId: showtime.studioId,
          },
        });

        if (validSeats.length !== seatIds.length) {
          throw new BadRequestException(
            'Satu atau lebih kursi tidak valid untuk studio pada jadwal ini',
          );
        }

        // Validasi: pastikan kursi belum dipesan orang lain
        const alreadyBooked = await tx.orderTicket.findMany({
          where: {
            showtimeId,
            seatId: { in: seatIds },
          },
        });

        if (alreadyBooked.length > 0) {
          throw new ConflictException(
            'Mohon maaf, satu atau lebih kursi yang Anda pilih telah dipesan orang lain.',
          );
        }

        const totalPrice = showtime.price * seatIds.length;
        const bookingCode = this.generateBookingCode();

        const newOrder = await tx.order.create({
          data: {
            userId,
            totalPrice,
            status: 'PENDING',
            bookingCode,
            picture,
            paymentType: picture ? 'MANUAL_TRANSFER' : null,
          },
        });

        const orderTicketsData = seatIds.map((seatId) => ({
          orderId: newOrder.id,
          showtimeId,
          seatId,
          price: showtime.price,
        }));

        await tx.orderTicket.createMany({
          data: orderTicketsData,
        });

        // Hapus kunci kursi sementara (SeatHold) milik user untuk kursi ini
        await tx.seatHold.deleteMany({
          where: {
            showtimeId,
            seatId: { in: seatIds },
            userId,
          },
        });

        return newOrder;
      });

      return this.prisma.order.findUnique({
        where: { id: order.id },
        include: {
          user: { select: { id: true, name: true, email: true } },
          ...ORDER_TICKETS_INCLUDE,
        },
      });
    } catch (error: any) {
      if (error.code === 'P2002') {
        throw new ConflictException('Mohon maaf, kursi telah dipesan orang lain.');
      }
      throw error;
    }
  }

  async uploadPaymentProof(
    orderId: number,
    user: any,
    file?: Express.Multer.File,
    pictureUrl?: string,
    baseUrl?: string,
  ) {
    const order = await this.prisma.order.findUnique({ where: { id: orderId } });
    if (!order) throw new NotFoundException('Pesanan tidak ditemukan');

    if (user.role !== 'ADMIN' && order.userId !== user.id) {
      throw new ForbiddenException('Anda tidak berhak mengunggah bukti pembayaran untuk pesanan ini');
    }

    if (order.status === 'SUCCESS') {
      throw new ConflictException('Pesanan ini sudah diverifikasi lunas oleh admin');
    }

    if (order.status === 'CANCELLED' || order.status === 'FAILED') {
      throw new BadRequestException(`Pesanan tidak valid untuk pembayaran (Status: ${order.status})`);
    }

    const resolvedPicture = await this.resolvePictureUrl(file, pictureUrl, baseUrl);
    if (!resolvedPicture) {
      throw new BadRequestException('Foto bukti pembayaran (picture) wajib diunggah');
    }

    const updatedOrder = await this.prisma.order.update({
      where: { id: orderId },
      data: {
        picture: resolvedPicture,
        paymentType: 'MANUAL_TRANSFER',
      },
      include: {
        user: { select: { id: true, name: true, email: true } },
        ...ORDER_TICKETS_INCLUDE,
      },
    });

    return {
      message: 'Bukti pembayaran berhasil diunggah. Menunggu verifikasi admin.',
      order: updatedOrder,
    };
  }

  async getPaymentProof(orderId: number, user: any) {
    const order = await this.prisma.order.findUnique({
      where: { id: orderId },
      include: {
        user: { select: { id: true, name: true, email: true } },
        ...ORDER_TICKETS_INCLUDE,
      },
    });

    if (!order) {
      throw new NotFoundException('Pesanan tidak ditemukan');
    }

    if (user.role !== 'ADMIN' && order.userId !== user.id) {
      throw new ForbiddenException('Anda tidak berhak melihat bukti pembayaran pesanan ini');
    }

    return {
      orderId: order.id,
      bookingCode: order.bookingCode,
      status: order.status,
      totalPrice: order.totalPrice,
      picture: order.picture,
      paidAt: order.paidAt,
      createdAt: order.createdAt,
      user: order.user,
    };
  }

  async findPendingOrders() {
    return this.prisma.order.findMany({
      where: { status: 'PENDING' },
      include: {
        user: { select: { id: true, name: true, email: true } },
        ...ORDER_TICKETS_INCLUDE,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async handleMidtransWebhook(body: any) {
    const { order_id, transaction_status, payment_type } = body;
    if (!order_id) throw new BadRequestException('Payload notifikasi tidak valid');

    const parts = order_id.split('-');
    const id = parseInt(parts[1], 10);
    if (!id) return { message: 'Order ID tidak valid' };

    const order = await this.prisma.order.findUnique({ where: { id } });
    if (!order) return { message: 'Pesanan tidak ditemukan' };

    if (transaction_status === 'capture' || transaction_status === 'settlement') {
      await this.prisma.order.update({
        where: { id },
        data: {
          status: 'SUCCESS',
          paidAt: new Date(),
          paymentType: payment_type || 'MIDTRANS',
        },
      });
      return { message: 'Pembayaran sukses tercatat' };
    }

    if (transaction_status === 'cancel' || transaction_status === 'expire' || transaction_status === 'deny') {
      await this.prisma.$transaction(async (tx) => {
        await tx.orderTicket.deleteMany({ where: { orderId: id } });
        await tx.order.update({
          where: { id },
          data: { status: 'CANCELLED' },
        });
      });
      return { message: 'Pesanan dibatalkan dan kursi dilepaskan kembali' };
    }

    return { message: 'Status transaksi diperbarui', status: transaction_status };
  }

  async generateQrCode(orderId: number, user: any) {
    const order = await this.prisma.order.findUnique({
      where: { id: orderId },
      include: ORDER_TICKETS_INCLUDE,
    });

    if (!order) {
      throw new NotFoundException('Pesanan tidak ditemukan');
    }

    if (user.role !== 'ADMIN' && order.userId !== user.id) {
      throw new ForbiddenException('Anda tidak berhak mengakses tiket ini');
    }

    if (order.status !== 'SUCCESS') {
      throw new BadRequestException(
        `Tiket belum dapat diakses karena pembayaran belum diverifikasi admin (Status: ${order.status})`,
      );
    }

    const qrCodeDataUrl = await QRCode.toDataURL(order.bookingCode, {
      width: 300,
      margin: 2,
      color: {
        dark: '#000000',
        light: '#ffffff',
      },
    });

    return {
      orderId: order.id,
      bookingCode: order.bookingCode,
      status: order.status,
      isCheckedIn: order.isCheckedIn,
      checkedInAt: order.checkedInAt,
      qrCodeDataUrl,
      ticketsCount: order.tickets.length,
      movieTitle: order.tickets[0]?.showtime?.movie?.title,
    };
  }

  async verifyTicket(bookingCode: string) {
    const order = await this.prisma.order.findUnique({
      where: { bookingCode },
      include: {
        user: { select: { id: true, name: true, email: true } },
        ...ORDER_TICKETS_INCLUDE,
      },
    });

    if (!order) {
      throw new NotFoundException('Kode tiket tidak ditemukan');
    }

    if (order.status !== 'SUCCESS') {
      throw new BadRequestException(`Tiket belum dibayar / tidak valid (Status: ${order.status})`);
    }

    if (order.isCheckedIn) {
      throw new ConflictException(
        `Tiket ini sudah pernah digunakan untuk check-in pada: ${order.checkedInAt?.toISOString()}`,
      );
    }

    const updatedOrder = await this.prisma.order.update({
      where: { id: order.id },
      data: {
        isCheckedIn: true,
        checkedInAt: new Date(),
      },
      include: {
        user: { select: { id: true, name: true, email: true } },
        ...ORDER_TICKETS_INCLUDE,
      },
    });

    return {
      message: 'Tiket berhasil diverifikasi! Selamat menonton.',
      checkedInAt: updatedOrder.checkedInAt,
      order: updatedOrder,
    };
  }

  async findAll() {
    return this.prisma.order.findMany({
      include: {
        user: { select: { id: true, name: true, email: true } },
        ...ORDER_TICKETS_INCLUDE,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findMyOrders(userId: number) {
    return this.prisma.order.findMany({
      where: { userId },
      include: ORDER_TICKETS_INCLUDE,
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: number, user: any) {
    const order = await this.prisma.order.findUnique({
      where: { id },
      include: {
        user: { select: { id: true, name: true, email: true } },
        ...ORDER_TICKETS_INCLUDE,
      },
    });

    if (!order) {
      throw new NotFoundException('Pesanan tidak ditemukan');
    }

    if (user.role !== 'ADMIN' && order.userId !== user.id) {
      throw new ForbiddenException('Anda tidak berhak melihat pesanan ini');
    }

    return order;
  }

  async updateStatus(id: number, updateDto: UpdateOrderStatusDto) {
    const order = await this.prisma.order.findUnique({ where: { id } });
    if (!order) throw new NotFoundException('Pesanan tidak ditemukan');

    const nextStatus = updateDto.status;

    if (nextStatus === 'FAILED' || nextStatus === 'CANCELLED') {
      return this.prisma.$transaction(async (tx) => {
        await tx.orderTicket.deleteMany({ where: { orderId: id } });
        return tx.order.update({
          where: { id },
          data: { status: nextStatus as any },
          include: {
            user: { select: { id: true, name: true, email: true } },
            ...ORDER_TICKETS_INCLUDE,
          },
        });
      });
    }

    return this.prisma.order.update({
      where: { id },
      data: {
        status: nextStatus as any,
        ...(nextStatus === 'SUCCESS'
          ? {
              paidAt: order.paidAt || new Date(),
              paymentType: order.paymentType || 'MANUAL_TRANSFER',
            }
          : {}),
      },
      include: {
        user: { select: { id: true, name: true, email: true } },
        ...ORDER_TICKETS_INCLUDE,
      },
    });
  }

  async remove(id: number) {
    const order = await this.prisma.order.findUnique({ where: { id } });
    if (!order) throw new NotFoundException('Pesanan tidak ditemukan');

    return this.prisma.$transaction(async (tx) => {
      await tx.orderTicket.deleteMany({ where: { orderId: id } });
      return tx.order.delete({ where: { id } });
    });
  }
}
