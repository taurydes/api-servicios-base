import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class CreateEmailDto {
    @ApiProperty({ example: 'destinatario@correo.com', description: 'Correo del destinatario' })
  @IsEmail()
  to: string;

  @ApiProperty({ example: 'Asunto de prueba', description: 'Asunto del correo' })
  @IsString()
  @IsNotEmpty()
  subject: string;

  @ApiProperty({ example: 'Contenido del correo', description: 'Texto o HTML del correo' })
  @IsString()
  @IsNotEmpty()
  content: string;
}
