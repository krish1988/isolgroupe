import { Injectable, Logger } from '@nestjs/common';
import { DatabaseService, ContactDocument } from '../database/database.service';
import { CreateContactDto } from './dto/create-contact.dto';

@Injectable()
export class ContactService {
  private readonly logger = new Logger(ContactService.name);

  constructor(private readonly db: DatabaseService) {}

  async create(createContactDto: CreateContactDto): Promise<{ success: boolean; message: string; data: ContactDocument }> {
    this.logger.log(`Received contact message from ${createContactDto.name} (${createContactDto.email})`);

    const saved = await this.db.saveContact(createContactDto);

    return {
      success: true,
      message: 'Merci pour votre message ! Notre équipe à Huningue vous répondra rapidement.',
      data: saved,
    };
  }

  async findAll(): Promise<ContactDocument[]> {
    return this.db.getAllContacts();
  }
}
