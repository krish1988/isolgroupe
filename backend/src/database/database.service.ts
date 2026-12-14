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

export interface GalleryItemDocument {
  id: string;
  title: string;
  category: string;
  location: string;
  description: string;
  imageUrl: string;
  fileName?: string;
  featured: boolean;
  createdAt: Date | string;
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

const GalleryMongooseSchema = new Schema<GalleryItemDocument>({
  id: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  category: { type: String, required: true },
  location: { type: String, default: 'Huningue (68)' },
  description: { type: String, default: '' },
  imageUrl: { type: String, required: true },
  fileName: { type: String },
  featured: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});

const DEFAULT_GALLERY_ITEMS: GalleryItemDocument[] = [
  {
    id: 'GAL-SEED-01',
    title: 'Villa Contemporaine — Isolation ITE & Enduit Minéral',
    category: 'Isolation ITE',
    location: 'Huningue (68330)',
    description:
      'Enveloppe thermique complète 140mm sous enduit taloché blanc pur avec parement pierre naturelle et éclairage architectural.',
    imageUrl: '/images/hero.jpg',
    featured: true,
    createdAt: '2026-10-12T10:00:00.000Z',
  },
  {
    id: 'GAL-SEED-02',
    title: 'Ravalement Complet & Volets Bleu Alsace',
    category: 'Façade & Ravalement',
    location: 'Saint-Louis (68300)',
    description:
      'Traitement curatif des fissures, enduit hydrofuge microporeux et remise en peinture siloxane des boiseries extérieures.',
    imageUrl: '/images/after_facade.jpg',
    featured: false,
    createdAt: '2026-10-08T14:30:00.000Z',
  },
  {
    id: 'GAL-SEED-03',
    title: 'Pose d’Isolant Graphité Haute Performance',
    category: 'Isolation ITE',
    location: 'Village-Neuf (68128)',
    description:
      'Suppression intégrale des ponts thermiques et amélioration du DPE de classe F vers classe B avec aides MaPrimeRénov\'.',
    imageUrl: '/images/isolation.jpg',
    featured: false,
    createdAt: '2026-10-02T09:15:00.000Z',
  },
  {
    id: 'GAL-SEED-04',
    title: 'Séjour Ouvert, Escalier Acier & Carrelage XXL',
    category: 'Rénovation Intérieure',
    location: 'Mulhouse (68100)',
    description:
      'Ouverture de mur porteur avec poutrelle IPN, pose de dalles grand format rectifiées, plâtrerie acoustique et éclairage LED.',
    imageUrl: '/images/renovation.jpg',
    featured: true,
    createdAt: '2026-09-25T16:45:00.000Z',
  },
  {
    id: 'GAL-SEED-05',
    title: 'Salle de Bains Prestige & Douche à l’Italienne',
    category: 'Salle de Bains',
    location: 'Blotzheim (68730)',
    description:
      'Conception clé en main avec étanchéité SPEC, receveur extra-plat, robinetterie encastrée et meuble vasque suspendu.',
    imageUrl: '/images/bathroom.jpg',
    featured: false,
    createdAt: '2026-09-18T11:20:00.000Z',
  },
  {
    id: 'GAL-SEED-06',
    title: 'Tableau Divisionnaire & Mise aux Normes NF C 15-100',
    category: 'Électricité',
    location: 'Frontière Bâle (CH)',
    description:
      'Mise en sécurité complète, protections différentielles 30mA, domotique d’éclairage et attestation Consuel.',
    imageUrl: '/images/electricite.jpg',
    featured: false,
    createdAt: '2026-09-10T08:40:00.000Z',
  },
];

@Injectable()
export class DatabaseService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(DatabaseService.name);
  private connection: Connection | null = null;
  private isMongoConnected = false;
  private quoteModel: Model<QuoteDocument> | null = null;
  private contactModel: Model<ContactDocument> | null = null;
  private galleryModel: Model<GalleryItemDocument> | null = null;

  // Fallback storage in JSON if MongoDB is not currently running
  private quotesFallback: QuoteDocument[] = [];
  private contactsFallback: ContactDocument[] = [];
  private galleryFallback: GalleryItemDocument[] = [];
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
        this.galleryFallback =
          Array.isArray(parsed.gallery) && parsed.gallery.length > 0
            ? parsed.gallery
            : [...DEFAULT_GALLERY_ITEMS];
      } else {
        this.galleryFallback = [...DEFAULT_GALLERY_ITEMS];
      }
    } catch {
      this.quotesFallback = [];
      this.contactsFallback = [];
      this.galleryFallback = [...DEFAULT_GALLERY_ITEMS];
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
            gallery: this.galleryFallback,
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
      const conn = await mongoose
        .createConnection(mongoUri, {
          serverSelectionTimeoutMS: 2500,
          connectTimeoutMS: 3000,
        })
        .asPromise();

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
      this.galleryModel = this.connection.model<GalleryItemDocument>(
        'GalleryItem',
        GalleryMongooseSchema,
      );

      // Seed gallery in Mongo if empty
      const existingCount = await this.galleryModel.countDocuments();
      if (existingCount === 0) {
        await this.galleryModel.insertMany(DEFAULT_GALLERY_ITEMS);
      }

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
  async saveQuote(
    quoteData: Omit<QuoteDocument, 'id' | 'createdAt' | 'status'> &
      Partial<QuoteDocument>,
  ): Promise<QuoteDocument> {
    const newQuote: QuoteDocument = {
      id:
        'QUOTE-' +
        Date.now() +
        '-' +
        Math.random().toString(36).substring(2, 7).toUpperCase(),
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
  async saveContact(
    contactData: Omit<ContactDocument, 'id' | 'createdAt' | 'status'>,
  ): Promise<ContactDocument> {
    const newContact: ContactDocument = {
      id:
        'MSG-' +
        Date.now() +
        '-' +
        Math.random().toString(36).substring(2, 7).toUpperCase(),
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

  // Gallery operations
  async getAllGalleryItems(category?: string): Promise<GalleryItemDocument[]> {
    let items: GalleryItemDocument[] = [];

    if (this.isMongoConnected && this.galleryModel) {
      try {
        const query = category && category !== 'Tous' ? { category } : {};
        items = await this.galleryModel.find(query).sort({ createdAt: -1 }).lean();
        return items;
      } catch (err) {
        this.logger.warn('Failed to query gallery from Mongo, using fallback', err);
      }
    }

    items = [...this.galleryFallback];
    if (category && category !== 'Tous') {
      items = items.filter((item) => item.category === category);
    }
    return items.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  }

  async getGalleryItemById(id: string): Promise<GalleryItemDocument | null> {
    if (this.isMongoConnected && this.galleryModel) {
      try {
        const doc = await this.galleryModel.findOne({ id }).lean();
        if (doc) return doc;
      } catch (err) {
        this.logger.warn('Gallery lookup failed', err);
      }
    }
    return this.galleryFallback.find((g) => g.id === id) || null;
  }

  async saveGalleryItem(
    itemData: Omit<GalleryItemDocument, 'createdAt'>,
  ): Promise<GalleryItemDocument> {
    const newItem: GalleryItemDocument = {
      ...itemData,
      createdAt: new Date().toISOString(),
    };

    if (this.isMongoConnected && this.galleryModel) {
      try {
        const doc = await this.galleryModel.create(newItem);
        return doc.toObject();
      } catch (err) {
        this.logger.warn('Failed to save gallery item to Mongo, using fallback', err);
      }
    }

    this.galleryFallback.unshift(newItem);
    this.saveFallbackData();
    return newItem;
  }

  async updateGalleryItem(
    id: string,
    updates: Partial<Omit<GalleryItemDocument, 'id' | 'createdAt'>>,
  ): Promise<GalleryItemDocument | null> {
    if (this.isMongoConnected && this.galleryModel) {
      try {
        const updated = await this.galleryModel
          .findOneAndUpdate({ id }, { $set: updates }, { new: true })
          .lean();
        if (updated) return updated;
      } catch (err) {
        this.logger.warn('Failed to update gallery item in Mongo', err);
      }
    }

    const idx = this.galleryFallback.findIndex((g) => g.id === id);
    if (idx === -1) return null;
    this.galleryFallback[idx] = { ...this.galleryFallback[idx], ...updates };
    this.saveFallbackData();
    return this.galleryFallback[idx];
  }

  async deleteGalleryItem(id: string): Promise<GalleryItemDocument | null> {
    if (this.isMongoConnected && this.galleryModel) {
      try {
        const deleted = await this.galleryModel.findOneAndDelete({ id }).lean();
        if (deleted) return deleted;
      } catch (err) {
        this.logger.warn('Failed to delete gallery item in Mongo', err);
      }
    }

    const idx = this.galleryFallback.findIndex((g) => g.id === id);
    if (idx === -1) return null;
    const [removed] = this.galleryFallback.splice(idx, 1);
    this.saveFallbackData();
    return removed;
  }

  async onModuleDestroy() {
    if (this.connection) {
      await this.connection.close();
    }
  }
}
