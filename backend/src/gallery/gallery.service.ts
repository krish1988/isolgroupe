import {
  Injectable,
  BadRequestException,
  NotFoundException,
  UnauthorizedException,
  Logger,
} from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import { DatabaseService, GalleryItemDocument } from '../database/database.service';
import { CreateGalleryItemDto, UpdateGalleryItemDto } from './dto/create-gallery.dto';

const ALLOWED_MIME_EXTENSIONS: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/jpg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/gif': 'gif',
};

@Injectable()
export class GalleryService {
  private readonly logger = new Logger(GalleryService.name);
  private readonly uploadsDir = path.join(process.cwd(), 'uploads', 'gallery');

  constructor(private readonly db: DatabaseService) {
    this.ensureUploadsDir();
  }

  private ensureUploadsDir() {
    if (!fs.existsSync(this.uploadsDir)) {
      fs.mkdirSync(this.uploadsDir, { recursive: true });
    }
  }

  verifyAdminCredentials(email?: string, password?: string): boolean {
    const expectedEmail = (process.env.ADMIN_EMAIL || 'contact@isolgroupe.fr')
      .trim()
      .toLowerCase();
    const expectedPassword = process.env.ADMIN_PASSWORD || 'isol2026';
    const providedEmail = (email || '').trim().toLowerCase();

    return Boolean(
      providedEmail &&
        password &&
        providedEmail === expectedEmail &&
        password === expectedPassword,
    );
  }

  assertAdmin(email?: string, password?: string) {
    if (!this.verifyAdminCredentials(email, password)) {
      throw new UnauthorizedException(
        'Identifiants administrateur invalides (email ou mot de passe).',
      );
    }
  }

  async findAll(category?: string): Promise<GalleryItemDocument[]> {
    return this.db.getAllGalleryItems(category);
  }

  async create(dto: CreateGalleryItemDto, adminEmail?: string, adminPass?: string) {
    this.assertAdmin(adminEmail, adminPass);
    this.ensureUploadsDir();

    const id =
      'GAL-' +
      Date.now() +
      '-' +
      Math.random().toString(36).substring(2, 6).toUpperCase();

    let finalImageUrl = dto.imageUrl?.trim() || '';
    let savedFileName: string | undefined;

    if (dto.imageData) {
      const match = dto.imageData.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
      if (!match) {
        throw new BadRequestException(
          'Format d’image invalide. Formats acceptés : JPG, PNG, WEBP, GIF.',
        );
      }

      const mimeType = match[1].toLowerCase();
      const ext = ALLOWED_MIME_EXTENSIONS[mimeType];
      if (!ext) {
        throw new BadRequestException(
          'Type de fichier non supporté. Utilisez JPG, PNG, WEBP ou GIF.',
        );
      }

      const buffer = Buffer.from(match[2], 'base64');
      if (buffer.length > 15 * 1024 * 1024) {
        throw new BadRequestException('L’image dépasse la limite de 15 Mo.');
      }

      savedFileName = `${id}.${ext}`;
      const diskPath = path.join(this.uploadsDir, savedFileName);
      fs.writeFileSync(diskPath, buffer);
      finalImageUrl = `/uploads/gallery/${savedFileName}`;
      this.logger.log(`Saved uploaded gallery image: ${savedFileName} (${Math.round(buffer.length / 1024)} KB)`);
    }

    if (!finalImageUrl) {
      throw new BadRequestException('Veuillez fournir une photo à téléverser.');
    }

    const item = await this.db.saveGalleryItem({
      id,
      title: dto.title.trim(),
      category: dto.category.trim(),
      location: dto.location?.trim() || 'Huningue (68330)',
      description: dto.description?.trim() || '',
      imageUrl: finalImageUrl,
      fileName: savedFileName,
      featured: Boolean(dto.featured),
    });

    return {
      success: true,
      message: 'Photo ajoutée à la galerie ISOL GROUPE.',
      item,
    };
  }

  async update(
    id: string,
    dto: UpdateGalleryItemDto,
    adminEmail?: string,
    adminPass?: string,
  ) {
    this.assertAdmin(adminEmail, adminPass);
    const updated = await this.db.updateGalleryItem(id, dto);
    if (!updated) {
      throw new NotFoundException('Photo introuvable.');
    }
    return {
      success: true,
      message: 'Photo mise à jour avec succès.',
      item: updated,
    };
  }

  async remove(id: string, adminEmail?: string, adminPass?: string) {
    this.assertAdmin(adminEmail, adminPass);
    const deleted = await this.db.deleteGalleryItem(id);
    if (!deleted) {
      throw new NotFoundException('Photo introuvable.');
    }

    if (deleted.fileName) {
      const diskPath = path.join(this.uploadsDir, path.basename(deleted.fileName));
      if (fs.existsSync(diskPath)) {
        try {
          fs.unlinkSync(diskPath);
        } catch (err) {
          this.logger.warn(`Could not delete file ${diskPath}`, err);
        }
      }
    }

    return {
      success: true,
      message: 'Photo supprimée de la galerie.',
      id,
    };
  }
}

