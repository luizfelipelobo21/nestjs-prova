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
Object.defineProperty(exports, "__esModule", { value: true });
exports.AddressService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let AddressService = class AddressService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createAddressDto) {
        const user = await this.prisma.user.findUnique({
            where: { id: createAddressDto.userId },
        });
        if (!user) {
            throw new common_1.NotFoundException(`Usuário com ID "${createAddressDto.userId}" não encontrado`);
        }
        const existingAddress = await this.prisma.address.findUnique({
            where: { userId: createAddressDto.userId },
        });
        if (existingAddress) {
            throw new common_1.ConflictException(`O usuário com ID "${createAddressDto.userId}" já possui um endereço cadastrado`);
        }
        return this.prisma.address.create({
            data: createAddressDto,
            include: {
                user: { select: { id: true, name: true, email: true } },
            },
        });
    }
    async findAll() {
        return this.prisma.address.findMany({
            include: {
                user: { select: { id: true, name: true, email: true } },
            },
        });
    }
    async findOne(id) {
        const address = await this.prisma.address.findUnique({
            where: { id },
            include: {
                user: { select: { id: true, name: true, email: true } },
            },
        });
        if (!address) {
            throw new common_1.NotFoundException(`Endereço com ID "${id}" não encontrado`);
        }
        return address;
    }
    async update(id, updateAddressDto) {
        await this.findOne(id);
        if (updateAddressDto.userId) {
            const currentAddress = await this.prisma.address.findUnique({ where: { id } });
            if (updateAddressDto.userId !== currentAddress.userId) {
                const conflict = await this.prisma.address.findUnique({
                    where: { userId: updateAddressDto.userId },
                });
                if (conflict) {
                    throw new common_1.ConflictException(`O usuário com ID "${updateAddressDto.userId}" já possui um endereço`);
                }
            }
        }
        return this.prisma.address.update({
            where: { id },
            data: updateAddressDto,
            include: {
                user: { select: { id: true, name: true, email: true } },
            },
        });
    }
    async remove(id) {
        await this.findOne(id);
        return this.prisma.address.delete({
            where: { id },
        });
    }
};
exports.AddressService = AddressService;
exports.AddressService = AddressService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], AddressService);
//# sourceMappingURL=address.service.js.map