import { IsString, IsNotEmpty, IsEmail, IsOptional, IsNumber } from 'class-validator';

export class CreateQuoteDto {
  @IsString()
  @IsNotEmpty({ message: 'Le nom est obligatoire' })
  name: string;

  @IsEmail({}, { message: 'Format d\'adresse email invalide' })
  @IsNotEmpty({ message: 'L\'email est obligatoire' })
  email: string;

  @IsString()
  @IsNotEmpty({ message: 'Le téléphone est obligatoire' })
  phone: string;

  @IsString()
  @IsOptional()
  address?: string;

  @IsString()
  @IsOptional()
  postalCode?: string;

  @IsString()
  @IsOptional()
  city?: string;

  @IsString()
  @IsNotEmpty({ message: 'Le type de service est obligatoire' })
  serviceType: string;

  @IsString()
  @IsOptional()
  propertyType?: string;

  @IsNumber()
  @IsOptional()
  surfaceArea?: number;

  @IsString()
  @IsOptional()
  budgetRange?: string;

  @IsString()
  @IsNotEmpty({ message: 'La description du projet est requise' })
  projectDetails: string;
}
