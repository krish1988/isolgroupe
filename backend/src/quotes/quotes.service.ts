import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { DatabaseService, QuoteDocument } from '../database/database.service';
import { CreateQuoteDto } from './dto/create-quote.dto';

@Injectable()
export class QuotesService {
  private readonly logger = new Logger(QuotesService.name);

  constructor(private readonly db: DatabaseService) {}

  async create(createQuoteDto: CreateQuoteDto): Promise<{ success: boolean; message: string; quote: QuoteDocument }> {
    this.logger.log(`Received new quote request from ${createQuoteDto.name} for ${createQuoteDto.serviceType}`);

    const saved = await this.db.saveQuote(createQuoteDto);

    return {
      success: true,
      message: 'Votre demande de devis a été enregistrée avec succès. Notre équipe vous recontactera sous 24h ouvrées.',
      quote: saved,
    };
  }

  async findAll(): Promise<QuoteDocument[]> {
    return this.db.getAllQuotes();
  }

  async findOne(id: string): Promise<QuoteDocument> {
    const quote = await this.db.getQuoteById(id);
    if (!quote) {
      throw new NotFoundException(`Devis avec l'ID ${id} non trouvé`);
    }
    return quote;
  }
}
