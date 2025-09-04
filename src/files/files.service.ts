import { Injectable } from '@nestjs/common';
import { UploadFileDto } from './dto/create-file.dto';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class FilesService {
  
async uploadFile(dto: UploadFileDto): Promise<{ url: string; name: string }> {
  const uploadsDir = process.env.UPLOADS_PATH || 'uploads';
  const uploadPath = path.isAbsolute(uploadsDir)
    ? uploadsDir
    : path.join(process.cwd(), uploadsDir);

  fs.mkdirSync(uploadPath, { recursive: true });

  const filePath = path.join(uploadPath, dto.name);

  // Extraer solo la parte base64 si viene con prefijo
  const base64 = dto.content.includes(',') ? dto.content.split(',')[1] : dto.content;
  fs.writeFileSync(filePath, Buffer.from(base64, 'base64'));

  const staticUrl = '/' + (uploadsDir.includes(':') ? 'uploads' : uploadsDir);
  return {
    url: `${staticUrl}/${dto.name}`,
    name: dto.name,
  };
}

  async getFileUrl(name: string): Promise<{ url: string }> {
    const uploadsDir = process.env.UPLOADS_PATH || 'uploads';
    const staticUrl = '/' + (uploadsDir.includes(':') ? 'uploads' : uploadsDir);

    // Usa variables de entorno para host y puerto, o valores por defecto
    const host = process.env.HOST || 'http://localhost';
    const port = process.env.PORT || 3000;

    return { url: `${host}:${port}${staticUrl}/${name}` };
  }
}
