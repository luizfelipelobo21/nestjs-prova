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
exports.UserService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let UserService = class UserService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createUserDto) {
        const existingUser = await this.prisma.user.findUnique({
            where: { email: createUserDto.email },
        });
        if (existingUser) {
            throw new common_1.ConflictException(`Email "${createUserDto.email}" já está em uso`);
        }
        const profile = await this.prisma.profile.findUnique({
            where: { id: createUserDto.profileId },
        });
        if (!profile) {
            throw new common_1.NotFoundException(`Perfil com ID "${createUserDto.profileId}" não encontrado`);
        }
        return this.prisma.user.create({
            data: createUserDto,
            include: {
                profile: { select: { id: true, name: true } },
                address: true,
            },
        });
    }
    async findAll() {
        return this.prisma.user.findMany({
            select: {
                id: true,
                email: true,
                name: true,
                profileId: true,
                createdAt: true,
                updatedAt: true,
                profile: { select: { id: true, name: true } },
                address: true,
            },
        });
    }
    async findOne(id) {
        const user = await this.prisma.user.findUnique({
            where: { id },
            select: {
                id: true,
                email: true,
                name: true,
                profileId: true,
                createdAt: true,
                updatedAt: true,
                profile: { select: { id: true, name: true } },
                address: true,
            },
        });
        if (!user) {
            throw new common_1.NotFoundException(`Usuário com ID "${id}" não encontrado`);
        }
        return user;
    }
    async update(id, updateUserDto) {
        await this.findOne(id);
        if (updateUserDto.email) {
            const existing = await this.prisma.user.findUnique({
                where: { email: updateUserDto.email },
            });
            if (existing && existing.id !== id) {
                throw new common_1.ConflictException(`Email "${updateUserDto.email}" já está em uso`);
            }
        }
        if (updateUserDto.profileId) {
            const profile = await this.prisma.profile.findUnique({
                where: { id: updateUserDto.profileId },
            });
            if (!profile) {
                throw new common_1.NotFoundException(`Perfil com ID "${updateUserDto.profileId}" não encontrado`);
            }
        }
        return this.prisma.user.update({
            where: { id },
            data: updateUserDto,
            select: {
                id: true,
                email: true,
                name: true,
                profileId: true,
                createdAt: true,
                updatedAt: true,
                profile: { select: { id: true, name: true } },
                address: true,
            },
        });
    }
    async remove(id) {
        await this.findOne(id);
        return this.prisma.user.delete({
            where: { id },
        });
    }
};
exports.UserService = UserService;
exports.UserService = UserService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], UserService);
//# sourceMappingURL=user.service.js.map