import * as nodemailer from 'nodemailer';
import * as dotenv from 'dotenv';
import { Injectable } from '@nestjs/common';
import { CreateEmailDto } from './dto/create-email.dto';

dotenv.config();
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

  async sendEmail(dto: CreateEmailDto) {
    return await this.transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: dto.to,
      subject: dto.subject,
      text: dto.content,
    });
  }
}
