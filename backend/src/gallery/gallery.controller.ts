import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  Headers,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { GalleryService } from './gallery.service';
import { CreateGalleryItemDto, UpdateGalleryItemDto } from './dto/create-gallery.dto';

@Controller('gallery')
export class GalleryController {
  constructor(private readonly galleryService: GalleryService) {}

  @Post('auth')
  verifyAuth(@Body() body: { email?: string; password?: string }) {
    const valid = this.galleryService.verifyAdminCredentials(
      body?.email,
      body?.password,
    );
    return { valid };
  }

  @Get()
  async findAll(@Query('category') category?: string) {
    return this.galleryService.findAll(category);
  }

  @Post()
  @UsePipes(new ValidationPipe({ transform: true, whitelist: true }))
  async create(
    @Body() dto: CreateGalleryItemDto,
    @Headers('x-admin-email') adminEmail?: string,
    @Headers('x-admin-pass') adminPass?: string,
  ) {
    return this.galleryService.create(dto, adminEmail, adminPass);
  }

  @Patch(':id')
  @UsePipes(new ValidationPipe({ transform: true, whitelist: true }))
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateGalleryItemDto,
    @Headers('x-admin-email') adminEmail?: string,
    @Headers('x-admin-pass') adminPass?: string,
  ) {
    return this.galleryService.update(id, dto, adminEmail, adminPass);
  }

  @Delete(':id')
  async remove(
    @Param('id') id: string,
    @Headers('x-admin-email') adminEmail?: string,
    @Headers('x-admin-pass') adminPass?: string,
  ) {
    return this.galleryService.remove(id, adminEmail, adminPass);
  }
}
