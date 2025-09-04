import { Controller, Post, Body } from '@nestjs/common';
import { EmailService } from './email.service';
import { CreateEmailDto, SendTemplateEmailDto } from './dto/create-email.dto';
import { ApiTags, ApiOperation, ApiResponse, ApiBody } from '@nestjs/swagger';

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

  @Post('send-template')
  @ApiOperation({ summary: 'Enviar correo usando plantilla HTML' })
  @ApiBody({ type: SendTemplateEmailDto })
  @ApiResponse({
    status: 201,
    description: 'Correo con plantilla enviado correctamente.',
  })
  async sendEmailWithTemplate(@Body() dto: SendTemplateEmailDto) {
    return await this.emailService.sendEmailWithTemplate(dto, dto.replacements);
  }
}
