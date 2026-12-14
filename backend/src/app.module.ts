import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './database/database.module';
import { QuotesModule } from './quotes/quotes.module';
import { ContactModule } from './contact/contact.module';
import { ServicesModule } from './services/services.module';
import { HealthModule } from './health/health.module';
import { GalleryModule } from './gallery/gallery.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    DatabaseModule,
    QuotesModule,
    ContactModule,
    ServicesModule,
    HealthModule,
    GalleryModule,
  ],
})
export class AppModule {}
