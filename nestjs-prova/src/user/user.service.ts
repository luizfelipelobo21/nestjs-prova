import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createUserDto: CreateUserDto) {
    // Verifica se email já existe
    const existingUser = await this.prisma.user.findUnique({
      where: { email: createUserDto.email },
    });
    if (existingUser) {
      throw new ConflictException(`Email "${createUserDto.email}" já está em uso`);
    }

    // Verifica se o perfil existe
    const profile = await this.prisma.profile.findUnique({
      where: { id: createUserDto.profileId },
    });
    if (!profile) {
      throw new NotFoundException(`Perfil com ID "${createUserDto.profileId}" não encontrado`);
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

  async findOne(id: string) {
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
      throw new NotFoundException(`Usuário com ID "${id}" não encontrado`);
    }

    return user;
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    await this.findOne(id);

    // Se está atualizando email, verifica duplicidade
    if (updateUserDto.email) {
      const existing = await this.prisma.user.findUnique({
        where: { email: updateUserDto.email },
      });
      if (existing && existing.id !== id) {
        throw new ConflictException(`Email "${updateUserDto.email}" já está em uso`);
      }
    }

    // Se está atualizando profileId, verifica existência
    if (updateUserDto.profileId) {
      const profile = await this.prisma.profile.findUnique({
        where: { id: updateUserDto.profileId },
      });
      if (!profile) {
        throw new NotFoundException(`Perfil com ID "${updateUserDto.profileId}" não encontrado`);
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

  async remove(id: string) {
    await this.findOne(id);

    return this.prisma.user.delete({
      where: { id },
    });
  }
}
