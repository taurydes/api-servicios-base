import { Controller, Post, Body, Get, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { Public } from './decorators/public.decorator';
import { ApiBearerAuth, ApiHeader, ApiTags } from '@nestjs/swagger';
import { HeaderTokenGuard } from './guards/headerToken.guard';
import { LoginUserDto } from './dto/create-auth.dto';

@ApiTags('Auth')
@ApiBearerAuth()
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('external-login')
  @Public()
  @UseGuards(HeaderTokenGuard)
  async login(@Body() loginDto: LoginUserDto) {
    return await this.authService.login(loginDto);
  }
}
