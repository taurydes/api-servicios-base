import { Controller, Post, Body, Get, Param } from '@nestjs/common';
import { FilesService } from './files.service';
import { UploadFileDto } from './dto/create-file.dto';

@Controller('files')
export class FilesController {
  constructor(private readonly filesService: FilesService) {}

  @Post('upload-base64')
  async uploadBase64(@Body() dto: UploadFileDto) {
    return await this.filesService.uploadFile(dto);
  }

  @Get('download/:name')
  getFileUrl(@Param('name') name: string) {
    return this.filesService.getFileUrl(name);
  }
}
