import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MinLength } from 'class-validator';

export class CreateProfileDto {
  @ApiProperty({
    description: 'Nome do perfil',
    example: 'ADMIN',
  })
  @IsString()
  @IsNotEmpty({ message: 'O nome do perfil é obrigatório' })
  @MinLength(2, { message: 'O nome deve ter pelo menos 2 caracteres' })
  name: string;
}
