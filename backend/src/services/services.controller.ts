import { Controller, Get } from '@nestjs/common';

export interface IsolServiceItem {
  id: string;
  title: string;
  category: 'EXTÉRIEUR & GROS ŒUVRE' | 'SECOND ŒUVRE & FINITIONS' | 'ÉNERGIE & CONFORT';
  shortDesc: string;
  fullDesc: string;
  features: string[];
  benefits: string[];
  guarantees: string[];
  estimatedDelay: string;
  bannerImage: string;
  icon: string;
}

@Controller('services')
export class ServicesController {
  @Get()
  getServices(): IsolServiceItem[] {
    return [
      {
        id: 'maconnerie',
        title: 'Maçonnerie Générale & Gros Œuvre',
        category: 'EXTÉRIEUR & GROS ŒUVRE',
        shortDesc: 'Fondations, murs porteurs, ouvertures de baies et surélévations réalisées selon les normes DTU.',
        fullDesc: 'Nos équipes de maçons chevronnés interviennent sur tous vos travaux de gros œuvre et de maçonnerie paysagère. Qu\'il s\'agisse d\'agrandir votre maison, de créer une terrasse béton ou de renforcer des structures existantes, nous vous garantissons une exécution robuste et pérenne.',
        features: [
          'Fondations & dalles en béton armé',
          'Murs porteurs et ouvertures d\'IPN',
          'Murs de clôture & murets en pierre',
          'Extensions et surélévations de maisons',
          'Escaliers et dalles extérieures'
        ],
        benefits: [
          'Solidité structurelle garantie 10 ans',
          'Conformité stricte aux Eurocodes et normes DTU',
          'Chantier propre et sécurisé'
        ],
        guarantees: ['Garantie Décennale', 'Assurance RC Professionnelle'],
        estimatedDelay: '2 à 4 semaines',
        bannerImage: '/images/hero.jpg',
        icon: 'Hammer'
      },
      {
        id: 'isolation',
        title: 'Isolation Thermique & Phonique (ITE & ITI)',
        category: 'ÉNERGIE & CONFORT',
        shortDesc: 'Isolation thermique par l\'extérieur (ITE) et intérieur, réduisant jusqu\'à 40% vos déperditions énergétiques.',
        fullDesc: 'Certifié pour les travaux d\'efficacité énergétique, ISOL Groupe enveloppe votre habitation d\'un manteau protecteur haute performance. Nous combinons des isolants minéraux, biosourcés ou polystyrène graphité pour un confort d\'été comme d\'hiver optimal.',
        features: [
          'Isolation Thermique par l\'Extérieur (ITE)',
          'Isolation des combles perdus & aménageables',
          'Isolation sous toiture & planchers bas',
          'Suppression totale des ponts thermiques',
          'Accompagnement éligibilité MaPrimeRénov\' & CEE'
        ],
        benefits: [
          'Jusqu\'à 40% d\'économies sur vos factures de chauffage',
          'Valorisation immédiate de l\'étiquette DPE',
          'Aides financières de l\'État déductibles'
        ],
        guarantees: ['Qualibat RGE', 'Garantie Décennale 10 ans', 'Matériaux certifiés ACERMI'],
        estimatedDelay: '1 à 3 semaines',
        bannerImage: '/images/isolation.jpg',
        icon: 'ShieldCheck'
      },
      {
        id: 'isolation-interieure',
        title: 'Isolation Thermique & Phonique Intérieure (ITI)',
        category: 'ÉNERGIE & CONFORT',
        shortDesc: 'Doublage thermique et acoustique des murs, combles aménageables, rampants et faux plafonds sans modifier la façade.',
        fullDesc: 'Idéale pour les appartements, maisons de caractère et façades préservées, notre isolation thermique par l\'intérieur (ITI) associe isolants haute performance, pare-vapeur continu et plâtrerie BA13 acoustique.',
        features: [
          'Doublage thermique & phonique des murs périphériques',
          'Isolation des combles aménageables & rampants de toiture',
          'Isolation des planchers bas, garages et caves',
          'Pose de pare-vapeur continu & plaques BA13 acoustiques/hydrofuges',
          'Accompagnement éligibilité MaPrimeRénov\' & CEE'
        ],
        benefits: [
          'Confort thermique et acoustique immédiat',
          'Respect intégral de l\'esthétique extérieure de la façade',
          'Finition plâtrerie prête à peindre'
        ],
        guarantees: ['Qualibat RGE', 'Garantie Décennale 10 ans', 'Matériaux certifiés ACERMI'],
        estimatedDelay: '1 à 2 semaines',
        bannerImage: '/images/isolation-interieure.jpg',
        icon: 'Home'
      },
      {
        id: 'ravalement-facade',
        title: 'Ravalement & Traitement de Façade',
        category: 'EXTÉRIEUR & GROS ŒUVRE',
        shortDesc: 'Nettoyage haute pression, traitement anti-mousse, réparation des fissures et enduits décoratifs.',
        fullDesc: 'La façade est le bouclier et la signature visuelle de votre bien. Nous redonnons éclat et imperméabilité à vos murs extérieurs grâce à des enduits hydrofuges microporeux, des crépis minéraux talochés et des traitements curatifs durables.',
        features: [
          'Diagnostic de façade & repérage des fissures',
          'Lavage haute pression & décapage doux',
          'Traitement fongicide, algicide & anti-mousse',
          'Enduits projetés, talochés, grattés ou écrasés',
          'Imperméabilisation et résines hydrofuges'
        ],
        benefits: [
          'Protection contre l\'humidité et le gel',
          'Rénovation esthétique contemporaine',
          'Conformité aux obligations légales de ravalement'
        ],
        guarantees: ['Garantie Décennale', 'Garantie Biennale de bon fonctionnement'],
        estimatedDelay: '1 à 2 semaines',
        bannerImage: '/images/after_facade.jpg',
        icon: 'Brush'
      },
      {
        id: 'peinture-exterieur',
        title: 'Peinture Extérieure & Boiseries',
        category: 'EXTÉRIEUR & GROS ŒUVRE',
        shortDesc: 'Mise en peinture protectrice des façades, volets, ferronneries, sous-toitures et bardages.',
        fullDesc: 'Nous appliquons des peintures extérieures haute résistance aux UV et aux intempéries extrêmes. Du bois au métal en passant par les revêtements minéraux, nous sublimons les détails extérieurs de votre propriété.',
        features: [
          'Peinture de façades pliolites, acryliques et siloxanes',
          'Décapage et lasure des volets & boiseries',
          'Traitement anticorrosion des ferronneries & garde-corps',
          'Peinture des débords de toit et bandeaux'
        ],
        benefits: [
          'Résistance maximale aux intempéries et rayons UV',
          'Palette de couleurs personnalisée et conforme au PLU',
          'Longévité et facilité d\'entretien'
        ],
        guarantees: ['Garantie décennale sur revêtements épais', 'Peintures éco-label A+'],
        estimatedDelay: '5 à 10 jours',
        bannerImage: '/images/after_facade.jpg',
        icon: 'PaintBucket'
      },
      {
        id: 'renovation-interieure',
        title: 'Rénovation Mur & Sol Intérieur',
        category: 'SECOND ŒUVRE & FINITIONS',
        shortDesc: 'Carrelage grand format, parquet massif/stratifié, plâtrerie, faux plafonds et peintures intérieures.',
        fullDesc: 'Transformez vos espaces de vie en havres de modernité. Nos artisans maîtrisent la pose de carrelages XXL, la réfection des sols, le doublage en plaques de plâtre acoustique et les finitions de peinture soignées.',
        features: [
          'Pose de carrelage, faïence & mosaïque',
          'Parquet contrecollé, massif ou vinyle LVT',
          'Plâtrerie, cloisons amovibles & faux plafonds décoratifs',
          'Peinture intérieure mate, satinée, velours (zéro COV)',
          'Aménagement d\'espaces ouverts & verrières d\'atelier'
        ],
        benefits: [
          'Finitions lisses et parfaites',
          'Isolation phonique renforcée entre pièces',
          'Design sur-mesure adapté à votre style'
        ],
        guarantees: ['Garantie 10 ans sur carrelage scellé', 'Normes NF DTU 52.1 & 59.1'],
        estimatedDelay: '2 à 3 semaines',
        bannerImage: '/images/renovation.jpg',
        icon: 'Layers'
      },
      {
        id: 'electricite',
        title: 'Électricité & Mise en Conformité',
        category: 'SECOND ŒUVRE & FINITIONS',
        shortDesc: 'Remise aux normes NF C 15-100, tableaux divisionnaires, éclairage architectural et domotique.',
        fullDesc: 'La sécurité électrique est primordiale pour votre famille et votre patrimoine. Nos électriciens qualifiés réalisent la rénovation intégrale de vos circuits, la mise à la terre, l\'installation de luminaires basse consommation et l\'automatisation de votre habitat.',
        features: [
          'Rénovation complète et mise en sécurité NF C 15-100',
          'Remplacement de tableau électrique et disjoncteurs différentiels',
          'Éclairage LED encastré, spots et variateurs connectés',
          'Prises de recharge pour véhicules électriques (IRVE)',
          'Attestation de conformité Consuel'
        ],
        benefits: [
          'Sécurité totale contre les risques d\'électrocution et d\'incendie',
          'Contrôle intelligent de vos consommations d\'énergie',
          'Chantier testé et certifié aux normes'
        ],
        guarantees: ['Garantie Décennale', 'Agrément Consuel'],
        estimatedDelay: '1 à 2 semaines',
        bannerImage: '/images/electricite.jpg',
        icon: 'Zap'
      },
      {
        id: 'plomberie',
        title: 'Plomberie, Sanitaire & Salle de Bains',
        category: 'SECOND ŒUVRE & FINITIONS',
        shortDesc: 'Création de salles de bain clé en main, douches à l\'italienne, chauffe-eau thermodynamique et réseaux sanitaires.',
        fullDesc: 'Conception et réalisation sur-mesure de vos pièces d\'eau. Du remplacement de vos colonnes d\'évacuation à la réalisation d\'une douche à l\'italienne carrelée avec robinetterie encastrée, nous assurons une étanchéité sans faille et une esthétique irréprochable.',
        features: [
          'Création complète de salles de bains contemporaines',
          'Douches à l\'italienne avec receveur extra-plat et caniveau inox',
          'Remplacement chauffe-eau standard ou thermodynamique',
          'Réseaux PER, multicouche et cuivre sans soudure apparente',
          'WC suspendus & robinetterie encastrée design'
        ],
        benefits: [
          'Étanchéité sous carrelage (SPEC) garantie',
          'Économies d\'eau avec robinetterie thermostatique moderne',
          'Livraison clé en main sans sous-traitance'
        ],
        guarantees: ['Garantie Décennale Plomberie', 'Assurance Étanche'],
        estimatedDelay: '1 à 2 semaines',
        bannerImage: '/images/bathroom.jpg',
        icon: 'Droplets'
      }
    ];
  }
}
