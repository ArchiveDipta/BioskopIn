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
exports.StudiosController = void 0;
const common_1 = require("@nestjs/common");
const studios_service_1 = require("./studios.service");
const create_studio_dto_1 = require("./dto/create-studio.dto");
const update_studio_dto_1 = require("./dto/update-studio.dto");
const swagger_1 = require("@nestjs/swagger");
const jwt_auth_guard_1 = require("../../common/guards/jwt-auth.guard");
const roles_guard_1 = require("../../common/guards/roles.guard");
const roles_decorator_1 = require("../../common/decorators/roles.decorator");
let StudiosController = class StudiosController {
    studiosService;
    constructor(studiosService) {
        this.studiosService = studiosService;
    }
    create(createStudioDto) {
        return this.studiosService.create(createStudioDto);
    }
    findAll(cinemaId, movieTitle) {
        return this.studiosService.findAll(cinemaId, movieTitle);
    }
    findOne(id) {
        return this.studiosService.findOne(id);
    }
    update(id, updateStudioDto) {
        return this.studiosService.update(id, updateStudioDto);
    }
    remove(id) {
        return this.studiosService.remove(id);
    }
};
exports.StudiosController = StudiosController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('ADMIN'),
    (0, swagger_1.ApiOperation)({
        summary: 'Membuat studio baru, kursi otomatis, jadwal penayangan, & masa tayang (Khusus Admin)',
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_studio_dto_1.CreateStudioDto]),
    __metadata("design:returntype", void 0)
], StudiosController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Melihat semua studio beserta film, jadwal penayangan, & masa tayang' }),
    (0, swagger_1.ApiQuery)({ name: 'cinemaId', required: false, description: 'Filter berdasarkan ID Bioskop' }),
    (0, swagger_1.ApiQuery)({ name: 'movieTitle', required: false, description: 'Filter berdasarkan judul film yang ditampilkan' }),
    __param(0, (0, common_1.Query)('cinemaId', new common_1.ParseIntPipe({ optional: true }))),
    __param(1, (0, common_1.Query)('movieTitle')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, String]),
    __metadata("design:returntype", void 0)
], StudiosController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Melihat detail studio, kursi, film tayangan, jadwal penayangan, & masa tayang' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], StudiosController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('ADMIN'),
    (0, swagger_1.ApiOperation)({
        summary: 'Mengubah data studio (judul film, jadwal penayangan, masa tayang, tata letak kursi) (Khusus Admin)',
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, update_studio_dto_1.UpdateStudioDto]),
    __metadata("design:returntype", void 0)
], StudiosController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('ADMIN'),
    (0, swagger_1.ApiOperation)({ summary: 'Menghapus studio beserta kursinya (Khusus Admin)' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], StudiosController.prototype, "remove", null);
exports.StudiosController = StudiosController = __decorate([
    (0, swagger_1.ApiTags)('Studios'),
    (0, common_1.Controller)('studios'),
    __metadata("design:paramtypes", [studios_service_1.StudiosService])
], StudiosController);
//# sourceMappingURL=studios.controller.js.map