import { Controller, Get } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';

@Controller('health')
export class HealthController {
  constructor(private readonly db: DatabaseService) {}

  @Get()
  checkHealth() {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      service: 'ISOL Groupe API Backend',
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
