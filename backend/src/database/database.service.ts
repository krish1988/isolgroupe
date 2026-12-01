import { Injectable, OnModuleInit, OnModuleDestroy, Logger } from '@nestjs/common';
import mongoose, { Connection, Model, Schema } from 'mongoose';
import * as fs from 'fs';
import * as path from 'path';

export interface QuoteDocument {
  id: string;
  name: string;
  email: string;
  phone: string;
  address?: string;
  postalCode?: string;
  city?: string;
  serviceType: string;
  propertyType?: string;
  surfaceArea?: number;
  budgetRange?: string;
  projectDetails: string;
  status: 'NOUVEAU' | 'EN_REVUE' | 'CONTACTÉ' | 'DEVIS_ENVOYÉ' | 'CLÔTURÉ';
  createdAt: Date;
}

export interface ContactDocument {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  status: 'NON_LU' | 'LU' | 'RÉPONDU';
  createdAt: Date;
}

const QuoteMongooseSchema = new Schema<QuoteDocument>({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  address: { type: String },
  postalCode: { type: String },
  city: { type: String },
  serviceType: { type: String, required: true },
  propertyType: { type: String },
  surfaceArea: { type: Number },
  budgetRange: { type: String },
  projectDetails: { type: String, required: true },
  status: { type: String, default: 'NOUVEAU' },
  createdAt: { type: Date, default: Date.now },
});

const ContactMongooseSchema = new Schema<ContactDocument>({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String },
  subject: { type: String, required: true },
  message: { type: String, required: true },
  status: { type: String, default: 'NON_LU' },
  createdAt: { type: Date, default: Date.now },
});

@Injectable()
export class DatabaseService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(DatabaseService.name);
  private connection: Connection | null = null;
  private isMongoConnected = false;
  private quoteModel: Model<QuoteDocument> | null = null;
  private contactModel: Model<ContactDocument> | null = null;

  // Fallback storage in JSON if MongoDB is not currently running
  private quotesFallback: QuoteDocument[] = [];
  private contactsFallback: ContactDocument[] = [];
  private fallbackFilePath = path.join(process.cwd(), 'data-storage.json');

  async onModuleInit() {
    this.loadFallbackData();
    await this.connectMongo();
  }

  private loadFallbackData() {
    try {
      if (fs.existsSync(this.fallbackFilePath)) {
        const raw = fs.readFileSync(this.fallbackFilePath, 'utf-8');
        const parsed = JSON.parse(raw);
        this.quotesFallback = parsed.quotes || [];
        this.contactsFallback = parsed.contacts || [];
      }
    } catch {
      this.quotesFallback = [];
      this.contactsFallback = [];
    }
  }

  private saveFallbackData() {
    try {
      fs.writeFileSync(
        this.fallbackFilePath,
        JSON.stringify(
          {
            quotes: this.quotesFallback,
            contacts: this.contactsFallback,
            updatedAt: new Date().toISOString(),
          },
          null,
          2,
        ),
      );
    } catch (e) {
      this.logger.error('Failed to save fallback data', e);
    }
  }

  private async connectMongo() {
    const mongoUri =
      process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/isol_groupe';
    this.logger.log(`Attempting connection to MongoDB at: ${mongoUri}`);

    try {
      const conn = await mongoose.createConnection(mongoUri, {
        serverSelectionTimeoutMS: 2500,
        connectTimeoutMS: 3000,
      }).asPromise();

      this.connection = conn;
      this.isMongoConnected = true;
      this.quoteModel = this.connection.model<QuoteDocument>(
        'Quote',
        QuoteMongooseSchema,
      );
      this.contactModel = this.connection.model<ContactDocument>(
        'Contact',
        ContactMongooseSchema,
      );

      this.logger.log('Successfully connected to MongoDB database!');
    } catch (error) {
      this.isMongoConnected = false;
      this.logger.warn(
        `MongoDB not accessible (${(error as Error).message}). Operating in resilient fallback mode with JSON persistence.`,
      );
    }
  }

  get isConnected(): boolean {
    return this.isMongoConnected;
  }

  // Quote operations
  async saveQuote(quoteData: Omit<QuoteDocument, 'id' | 'createdAt' | 'status'> & Partial<QuoteDocument>): Promise<QuoteDocument> {
    const newQuote: QuoteDocument = {
      id: 'QUOTE-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7).toUpperCase(),
      name: quoteData.name,
      email: quoteData.email,
      phone: quoteData.phone,
      address: quoteData.address || '',
      postalCode: quoteData.postalCode || '',
      city: quoteData.city || '',
      serviceType: quoteData.serviceType,
      propertyType: quoteData.propertyType || 'Maison individuelle',
      surfaceArea: quoteData.surfaceArea || 0,
      budgetRange: quoteData.budgetRange || 'Non spécifié',
      projectDetails: quoteData.projectDetails,
      status: quoteData.status || 'NOUVEAU',
      createdAt: new Date(),
    };

    if (this.isMongoConnected && this.quoteModel) {
      try {
        const doc = await this.quoteModel.create(newQuote);
        return doc.toObject();
      } catch (err) {
        this.logger.warn('Failed to save to Mongo, saving to fallback cache', err);
      }
    }

    this.quotesFallback.unshift(newQuote);
    this.saveFallbackData();
    return newQuote;
  }

  async getAllQuotes(): Promise<QuoteDocument[]> {
    if (this.isMongoConnected && this.quoteModel) {
      try {
        const docs = await this.quoteModel.find().sort({ createdAt: -1 }).lean();
        if (docs.length > 0) return docs;
      } catch (err) {
        this.logger.warn('Failed to query Mongo, using fallback', err);
      }
    }
    return this.quotesFallback;
  }

  async getQuoteById(id: string): Promise<QuoteDocument | null> {
    if (this.isMongoConnected && this.quoteModel) {
      try {
        const doc = await this.quoteModel.findOne({ id }).lean();
        if (doc) return doc;
      } catch (err) {
        this.logger.warn('Query failed', err);
      }
    }
    return this.quotesFallback.find((q) => q.id === id) || null;
  }

  // Contact operations
  async saveContact(contactData: Omit<ContactDocument, 'id' | 'createdAt' | 'status'>): Promise<ContactDocument> {
    const newContact: ContactDocument = {
      id: 'MSG-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7).toUpperCase(),
      name: contactData.name,
      email: contactData.email,
      phone: contactData.phone || '',
      subject: contactData.subject,
      message: contactData.message,
      status: 'NON_LU',
      createdAt: new Date(),
    };

    if (this.isMongoConnected && this.contactModel) {
      try {
        const doc = await this.contactModel.create(newContact);
        return doc.toObject();
      } catch (err) {
        this.logger.warn('Failed to save message to Mongo, using fallback', err);
      }
    }

    this.contactsFallback.unshift(newContact);
    this.saveFallbackData();
    return newContact;
  }

  async getAllContacts(): Promise<ContactDocument[]> {
    if (this.isMongoConnected && this.contactModel) {
      try {
        const docs = await this.contactModel.find().sort({ createdAt: -1 }).lean();
        if (docs.length > 0) return docs;
      } catch (err) {
        this.logger.warn('Failed to query Mongo', err);
      }
    }
    return this.contactsFallback;
  }

  async onModuleDestroy() {
    if (this.connection) {
      await this.connection.close();
    }
  }
}
