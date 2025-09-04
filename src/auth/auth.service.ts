import {
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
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

    const token = this.jwtService.sign(
      { id: user.id },
      {
        secret: this.configService.get<string>('JWTKEY_VALIDATOR') || 'secret',
        expiresIn: this.configService.get<string>('TOKEN_VALIDATOR_EXPIRE') || '1h',
      },
    );

    return {
      access_token: token,
      userId: user.id,
      name: user.name,
      roleId: user.roleId,
      role: user.role.name,
    };
  }
}