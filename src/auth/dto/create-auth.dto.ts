import { ApiProperty } from '@nestjs/swagger';
import { IsNumberString, IsString, MinLength } from 'class-validator';

export class LoginUserDto {
  @ApiProperty({
    description: 'Nombre de usuario',
    example: 'jhonDoe',
  })
  @IsString({
    message: 'Debe ingresar un nombre de usuario',
  })
  username: string;

  @ApiProperty({
    description: 'Contraseña del usuario',
    example: 'Abcd1234.',
    minLength: 6,
  })
  @IsString({ message: 'La contraseña debe ser una cadena de texto' })
  @MinLength(6, { message: 'La contraseña debe tener al menos 6 caracteres' })
  password: string;

}
