import { Controller, Post, Body } from '@nestjs/common';
import { EmailService } from './email.service';
import { CreateEmailDto } from './dto/create-email.dto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('email')
@Controller('email')
export class EmailController {
  constructor(private readonly emailService: EmailService) {}

  @Post('send')
  @ApiOperation({ summary: 'Enviar correo de prueba' })
  @ApiResponse({ status: 201, description: 'Correo enviado correctamente.' })
  async sendEmail(@Body() dto: CreateEmailDto) {
    return await this.emailService.sendEmail(dto);
  }
}
