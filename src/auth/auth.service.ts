import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { JwtService } from '@nestjs/jwt';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { User } from '../user/entities/user.entity';
import { DatabaseConnectionName } from 'src/database/DatabaseConnectionName';
import { LoginUserDto } from './dto/create-auth.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User, DatabaseConnectionName.DB_MAIN)
    private readonly userRepository: Repository<User>,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async login(loginUserDto: LoginUserDto): Promise<{
    access_token: string;
    userId: number;
    name: string;
    roleId: number;
    role: string;
  }> {
    const { username, password } = loginUserDto;

    const user = await this.userRepository.findOne({
      where: [{ name: username }],
      relations: ['role'],
    });

    if (!user) {
      throw new UnauthorizedException('Usuario no encontrado');
    }

    if (!user.status) {
      throw new UnauthorizedException('Usuario inactivo');
    }

    // Comparar la contraseña encriptada
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const payload: { id: number } = { id: user.id };

    // Normaliza expiresIn: acepta número (segundos) o formatos '1h','7d','30m','10s'
    const rawExpires =
      this.configService.get<string>('TOKEN_VALIDATOR_EXPIRE') ?? '1h';

    // Si es número en string lo convierte, sino lo deja (ej: '1h', '7d')

    const secret =
      this.configService.get<string>('JWTKEY_VALIDATOR') ?? 'secret';

    const token = await this.jwtService.signAsync(payload, {
      secret,
      expiresIn: 1,
    });

    return {
      access_token: token,
      userId: user.id,
      name: user.name,
      roleId: user.roleId,
      role: user.role.name,
    };
  }
}
