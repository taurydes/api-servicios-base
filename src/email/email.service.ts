import * as fs from 'fs';
import * as path from 'path';
import * as nodemailer from 'nodemailer';
import { Injectable } from '@nestjs/common';
import { CreateEmailDto } from './dto/create-email.dto';

@Injectable()
export class EmailService {
  private transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: Number(process.env.EMAIL_PORT),
    secure: process.env.EMAIL_SECURE === 'true',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  private extractBase64(data: string): Buffer {
    // Si es data URL, extrae solo la parte base64
    if (data.startsWith('data:')) {
      const base64 = data.split(',')[1];
      return Buffer.from(base64, 'base64');
    }
    // Si es solo base64, lo convierte directamente
    return Buffer.from(data, 'base64');
  }

  async sendEmail(dto: CreateEmailDto) {
    const attachments = dto.attachments?.map((att) => ({
      filename: att.filename,
      content: this.extractBase64(att.content),
      contentType: att.contentType,
    }));

    return await this.transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: dto.to,
      subject: dto.subject,
      html: dto.content,
      // text: dto.content,//usar text para text plano
      attachments,
    });
  }

  private getHtmlTemplate(replacements: Record<string, string>): string {
    const templatePath = path.resolve(
      process.cwd(),
      'src',
      'common',
      'templates',
      'initial.html',
    );
    let html = fs.readFileSync(templatePath, 'utf8');
    for (const key in replacements) {
      html = html.replace(new RegExp(`{{${key}}}`, 'g'), replacements[key]);
    }
    return html;
  }

  async sendEmailWithTemplate(
    dto: CreateEmailDto,
    replacements: Record<string, string>,
  ) {
    const attachments = dto.attachments?.map((att) => ({
      filename: att.filename,
      content: this.extractBase64(att.content),
      contentType: att.contentType,
    }));

    const htmlContent = this.getHtmlTemplate(replacements);

    return await this.transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: dto.to,
      subject: dto.subject,
      html: htmlContent,
      attachments,
    });
  }
}
