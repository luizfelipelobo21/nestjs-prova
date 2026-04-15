import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsString, IsUUID, Min } from 'class-validator';

export class CreateAddressDto {
  @ApiProperty({ description: 'Rua ou Avenida', example: 'Rua das Flores' })
  @IsString()
  @IsNotEmpty({ message: 'A rua é obrigatória' })
  street: string;

  @ApiProperty({ description: 'Número', example: 123 })
  @IsInt({ message: 'O número deve ser inteiro' })
  @Min(1)
  number: number;

  @ApiProperty({ description: 'Cidade', example: 'Goiânia' })
  @IsString()
  @IsNotEmpty({ message: 'A cidade é obrigatória' })
  city: string;

  @ApiProperty({ description: 'Estado (sigla)', example: 'GO' })
  @IsString()
  @IsNotEmpty({ message: 'O estado é obrigatório' })
  state: string;

  @ApiProperty({ description: 'CEP', example: '74000-000' })
  @IsString()
  @IsNotEmpty({ message: 'O CEP é obrigatório' })
  zipCode: string;

  @ApiProperty({ description: 'ID do usuário associado (UUID)', example: 'uuid-do-user' })
  @IsUUID('4', { message: 'userId deve ser um UUID válido' })
  @IsNotEmpty()
  userId: string;
}
