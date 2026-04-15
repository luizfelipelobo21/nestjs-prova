import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAddressDto } from './dto/create-address.dto';
import { UpdateAddressDto } from './dto/update-address.dto';

@Injectable()
export class AddressService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createAddressDto: CreateAddressDto) {
    // Verifica se o usuário existe
    const user = await this.prisma.user.findUnique({
      where: { id: createAddressDto.userId },
    });
    if (!user) {
      throw new NotFoundException(`Usuário com ID "${createAddressDto.userId}" não encontrado`);
    }

    // Verifica se o usuário já tem endereço (relação 1:1)
    const existingAddress = await this.prisma.address.findUnique({
      where: { userId: createAddressDto.userId },
    });
    if (existingAddress) {
      throw new ConflictException(
        `O usuário com ID "${createAddressDto.userId}" já possui um endereço cadastrado`,
      );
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

  async findOne(id: string) {
    const address = await this.prisma.address.findUnique({
      where: { id },
      include: {
        user: { select: { id: true, name: true, email: true } },
      },
    });

    if (!address) {
      throw new NotFoundException(`Endereço com ID "${id}" não encontrado`);
    }

    return address;
  }

  async update(id: string, updateAddressDto: UpdateAddressDto) {
    await this.findOne(id);

    // Se está trocando o userId, verifica se o novo usuário já tem endereço
    if (updateAddressDto.userId) {
      const currentAddress = await this.prisma.address.findUnique({ where: { id } });
      if (updateAddressDto.userId !== currentAddress.userId) {
        const conflict = await this.prisma.address.findUnique({
          where: { userId: updateAddressDto.userId },
        });
        if (conflict) {
          throw new ConflictException(
            `O usuário com ID "${updateAddressDto.userId}" já possui um endereço`,
          );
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

  async remove(id: string) {
    await this.findOne(id);

    return this.prisma.address.delete({
      where: { id },
    });
  }
}
