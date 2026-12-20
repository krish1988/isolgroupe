import { Controller, Get } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { getS3Config } from '../gallery/s3-storage.helper';

@Controller('health')
export class HealthController {
  constructor(private readonly db: DatabaseService) {}

  @Get()
  checkHealth() {
    const s3 = getS3Config();
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      service: 'ISOL Groupe API Backend',
      storage: s3 ? `aws-s3 (${s3.region})` : 'local-disk',
      company: {
        name: 'ISOL GROUPE',
        tagline: 'VOS PROJETS, NOTRE EXPERTISE',
        phone: '09 62 31 65 40',
        email: 'contact@isolgroupe.fr',
        address: '1 rue du raisin, 68330 Huningue',
        website: 'www.isolgroupe.fr',
        coverageArea: 'Huningue, Saint-Louis, Mulhouse, Haut-Rhin (68), Région Frontalière Bâle / Suisse / Allemagne'
      },
      database: {
        type: 'MongoDB',
        connected: this.db.isConnected,
        status: this.db.isConnected ? 'CONNECTED' : 'FALLBACK_STORAGE_ACTIVE'
      }
    };
  }
}
