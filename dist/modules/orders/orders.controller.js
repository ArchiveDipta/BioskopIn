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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrdersController = void 0;
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const orders_service_1 = require("./orders.service");
const checkout_order_dto_1 = require("./dto/checkout-order.dto");
const update_order_status_dto_1 = require("./dto/update-order-status.dto");
const verify_ticket_dto_1 = require("./dto/verify-ticket.dto");
const verify_payment_dto_1 = require("./dto/verify-payment.dto");
const swagger_1 = require("@nestjs/swagger");
const jwt_auth_guard_1 = require("../../common/guards/jwt-auth.guard");
const roles_guard_1 = require("../../common/guards/roles.guard");
const roles_decorator_1 = require("../../common/decorators/roles.decorator");
const request_util_1 = require("../../common/utils/request.util");
let OrdersController = class OrdersController {
    ordersService;
    constructor(ordersService) {
        this.ordersService = ordersService;
    }
    checkout(checkoutDto, files, req) {
        return this.ordersService.checkout(req.user.id, checkoutDto, files?.[0], (0, request_util_1.getRequestBaseUrl)(req));
    }
    uploadPaymentProof(id, files, pictureUrl, req) {
        return this.ordersService.uploadPaymentProof(id, req.user, files?.[0], pictureUrl, (0, request_util_1.getRequestBaseUrl)(req));
    }
    payWithProof(id, files, pictureUrl, req) {
        return this.ordersService.uploadPaymentProof(id, req.user, files?.[0], pictureUrl, (0, request_util_1.getRequestBaseUrl)(req));
    }
    verifyTicket(verifyDto) {
        return this.ordersService.verifyTicket(verifyDto.bookingCode);
    }
    findMyOrders(req) {
        return this.ordersService.findMyOrders(req.user.id);
    }
    findPendingOrders() {
        return this.ordersService.findPendingOrders();
    }
    findAll() {
        return this.ordersService.findAll();
    }
    getPaymentProof(id, req) {
        return this.ordersService.getPaymentProof(id, req.user);
    }
    findOne(id, req) {
        return this.ordersService.findOne(id, req.user);
    }
    getQrCode(id, req) {
        return this.ordersService.generateQrCode(id, req.user);
    }
    verifyPayment(id, verifyDto) {
        return this.ordersService.updateStatus(id, verifyDto);
    }
    updateStatus(id, updateDto) {
        return this.ordersService.updateStatus(id, updateDto);
    }
    remove(id) {
        return this.ordersService.remove(id);
    }
};
exports.OrdersController = OrdersController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseInterceptors)((0, platform_express_1.AnyFilesInterceptor)({ limits: { fileSize: 5 * 1024 * 1024 } })),
    (0, swagger_1.ApiConsumes)('multipart/form-data', 'application/json'),
    (0, swagger_1.ApiBody)({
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
    }),
    (0, swagger_1.ApiOperation)({
        summary: 'Membuat pesanan tiket baru dengan foto bukti pembayaran (Checkout)',
    }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.UploadedFiles)()),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [checkout_order_dto_1.CheckoutDto, Object, Object]),
    __metadata("design:returntype", void 0)
], OrdersController.prototype, "checkout", null);
__decorate([
    (0, common_1.Post)(':id/payment-proof'),
    (0, common_1.UseInterceptors)((0, platform_express_1.AnyFilesInterceptor)({ limits: { fileSize: 5 * 1024 * 1024 } })),
    (0, swagger_1.ApiConsumes)('multipart/form-data', 'application/json'),
    (0, swagger_1.ApiBody)({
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
    }),
    (0, swagger_1.ApiOperation)({
        summary: 'Upload / perbarui foto bukti pembayaran untuk pesanan yang masih PENDING',
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.UploadedFiles)()),
    __param(2, (0, common_1.Body)('picture')),
    __param(3, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object, Object, Object]),
    __metadata("design:returntype", void 0)
], OrdersController.prototype, "uploadPaymentProof", null);
__decorate([
    (0, common_1.Post)(':id/pay'),
    (0, common_1.UseInterceptors)((0, platform_express_1.AnyFilesInterceptor)({ limits: { fileSize: 5 * 1024 * 1024 } })),
    (0, swagger_1.ApiConsumes)('multipart/form-data', 'application/json'),
    (0, swagger_1.ApiBody)({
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
    }),
    (0, swagger_1.ApiOperation)({
        summary: 'Upload foto bukti pembayaran pesanan (menunggu verifikasi admin)',
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.UploadedFiles)()),
    __param(2, (0, common_1.Body)('picture')),
    __param(3, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object, Object, Object]),
    __metadata("design:returntype", void 0)
], OrdersController.prototype, "payWithProof", null);
__decorate([
    (0, common_1.Post)('verify-ticket'),
    (0, roles_decorator_1.Roles)('ADMIN'),
    (0, swagger_1.ApiOperation)({
        summary: 'Verifikasi tiket bioskop & check-in penonton oleh staf (Khusus Admin)',
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [verify_ticket_dto_1.VerifyTicketDto]),
    __metadata("design:returntype", void 0)
], OrdersController.prototype, "verifyTicket", null);
__decorate([
    (0, common_1.Get)('my-orders'),
    (0, swagger_1.ApiOperation)({ summary: 'Mengambil riwayat pesanan milik user yang sedang login' }),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], OrdersController.prototype, "findMyOrders", null);
__decorate([
    (0, common_1.Get)('pending'),
    (0, roles_decorator_1.Roles)('ADMIN'),
    (0, swagger_1.ApiOperation)({
        summary: 'Melihat daftar pesanan PENDING beserta foto bukti pembayaran untuk diverifikasi (Khusus Admin)',
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], OrdersController.prototype, "findPendingOrders", null);
__decorate([
    (0, common_1.Get)(),
    (0, roles_decorator_1.Roles)('ADMIN'),
    (0, swagger_1.ApiOperation)({ summary: 'Mengambil seluruh data pesanan beserta bukti pembayaran (Khusus Admin)' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], OrdersController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id/payment-proof'),
    (0, swagger_1.ApiOperation)({
        summary: 'Melihat foto bukti pembayaran pesanan (Khusus Admin atau pemilik pesanan)',
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", void 0)
], OrdersController.prototype, "getPaymentProof", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Mengambil detail satu pesanan (Hanya pemilik atau Admin)' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", void 0)
], OrdersController.prototype, "findOne", null);
__decorate([
    (0, common_1.Get)(':id/qrcode'),
    (0, swagger_1.ApiOperation)({ summary: 'Mendapatkan QR Code E-Ticket (Setelah diverifikasi Admin)' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", void 0)
], OrdersController.prototype, "getQrCode", null);
__decorate([
    (0, common_1.Patch)(':id/verify-payment'),
    (0, roles_decorator_1.Roles)('ADMIN'),
    (0, swagger_1.ApiOperation)({
        summary: 'Verifikasi bukti pembayaran pesanan oleh Admin (SUCCESS / FAILED / CANCELLED)',
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, verify_payment_dto_1.VerifyPaymentDto]),
    __metadata("design:returntype", void 0)
], OrdersController.prototype, "verifyPayment", null);
__decorate([
    (0, common_1.Patch)(':id/status'),
    (0, roles_decorator_1.Roles)('ADMIN'),
    (0, swagger_1.ApiOperation)({ summary: 'Memperbarui status pesanan (Khusus Admin)' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, update_order_status_dto_1.UpdateOrderStatusDto]),
    __metadata("design:returntype", void 0)
], OrdersController.prototype, "updateStatus", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, roles_decorator_1.Roles)('ADMIN'),
    (0, swagger_1.ApiOperation)({ summary: 'Menghapus pesanan secara permanen (Khusus Admin)' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], OrdersController.prototype, "remove", null);
exports.OrdersController = OrdersController = __decorate([
    (0, swagger_1.ApiTags)('Orders'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, common_1.Controller)('orders'),
    __metadata("design:paramtypes", [orders_service_1.OrdersService])
], OrdersController);
//# sourceMappingURL=orders.controller.js.map