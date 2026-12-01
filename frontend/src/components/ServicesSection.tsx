'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { 
  Hammer, 
  ShieldCheck, 
  Brush, 
  PaintBucket, 
  Layers, 
  Zap, 
  Droplets, 
  Check, 
  ArrowRight, 
  X, 
  Clock, 
  Award,
  Sparkles,
  Phone
} from 'lucide-react';

interface ServiceItem {
  id: string;
  title: string;
  category: string;
  shortDesc: string;
  fullDesc: string;
  features: string[];
  benefits: string[];
  guarantees: string[];
  delay: string;
  image: string;
  featured?: boolean;
}

const servicesList: ServiceItem[] = [
  {
    id: 'isolation',
    title: 'Isolation Thermique par l\'Extérieur (ITE)',
    category: 'Haute Efficacité Énergétique',
    shortDesc: 'Pose d\'isolants sous enduit haute performance, suppression de 100% des ponts thermiques et éligibilité MaPrimeRénov\'.',
    fullDesc: 'Véritable manteau protecteur pour votre villa ou immeuble, l\'isolation par l\'extérieur conjugue économies d\'énergie spectaculaires et valorisation architecturale sans empiéter sur vos espaces habitables intérieurs.',
    features: [
      'Isolation Thermique par l\'Extérieur (ITE sous enduit armé)',
      'Isolation soufflée des combles perdus & toitures',
      'Suppression intégrale des ponts thermiques de dalles',
      'Accompagnement administratif aux aides de l\'État (MaPrimeRénov\' & CEE)'
    ],
    benefits: [
      'Jusqu\'à 40% de réduction sur vos factures de chauffage',
      'Amélioration immédiate de l\'étiquette DPE',
      'Aides publiques déductibles directement'
    ],
    guarantees: ['Label RGE Qualibat', 'Garantie Décennale 10 ans', 'Certificats ACERMI'],
    delay: '1 à 3 semaines',
    image: '/images/isolation.jpg',
    featured: true
  },
  {
    id: 'ravalement',
    title: 'Ravalement & Traitement de Façade',
    category: 'Enveloppe & Façade',
    shortDesc: 'Nettoyage haute pression, traitement curatif fongicide, réparation armée des fissures et enduits talochés.',
    fullDesc: 'Nous redonnons noblesse et protection à vos façades grâce à des enduits minéraux hydrofuges microporeux résistant aux cycles de gel et intempéries.',
    features: [
      'Nettoyage vapeur et décapage minutieux',
      'Traitement fongicide et anti-mousse préventif',
      'Rebouchage armé des fissures structurelles',
      'Enduits monocouches projetés et talochés'
    ],
    benefits: [
      'Protection pérenne contre l\'humidité',
      'Esthétique contemporaine valorisante',
      'Respect des obligations légales de ravalement'
    ],
    guarantees: ['Garantie Décennale SMABTP', 'Enduits certifiés CSTB'],
    delay: '1 à 2 semaines',
    image: '/images/after_facade.jpg'
  },
  {
    id: 'maconnerie',
    title: 'Maçonnerie Générale & Gros Œuvre',
    category: 'Gros Œuvre & Structure',
    shortDesc: 'Fondations, ouvertures de murs porteurs avec poutrelles IPN, extensions béton et surélévations.',
    fullDesc: 'De l\'agrandissement de votre demeure à l\'abattage d\'un mur porteur avec calculs de descente de charge, nos maçons expérimentés garantissent une rigidité absolue conforme aux Eurocodes.',
    features: [
      'Fondations et dalles en béton armé',
      'Ouverture de murs porteurs & pose d\'IPN certifiée',
      'Murs de clôture & perrons d\'accès maçonnés',
      'Surélévations et extensions de maisons individuelles'
    ],
    benefits: [
      'Stabilité structurelle garantie 10 ans',
      'Conformité stricte aux normes DTU',
      'Chantier sécurisé sous contrôle technique'
    ],
    guarantees: ['Garantie Décennale 10 ans', 'Assurance RC Professionnelle'],
    delay: '2 à 4 semaines',
    image: '/images/hero.jpg'
  },
  {
    id: 'renovation-int',
    title: 'Rénovation Mur & Sol Intérieur',
    category: 'Second Œuvre & Finitions',
    shortDesc: 'Pose de carrelage XXL grand format, parquets massifs, plâtrerie acoustique et peintures velours.',
    fullDesc: 'Nos artisans métamorphosent vos espaces de vie. Ragréages autolissants, parquets en chevrons, carrelages rectifiés grand format et finitions de peinture soignées.',
    features: [
      'Carrelage grand format et faïence rectifiée',
      'Parquet massif, contrecollé ou vinyle LVT haut de gamme',
      'Plâtrerie, faux plafonds et cloisons phoniques BA13',
      'Peintures intérieures mates, satinées et velours'
    ],
    benefits: [
      'Alignements millimétrés et finitions lisses',
      'Insonorisation renforcée entre espaces',
      'Confort moderne et durable'
    ],
    guarantees: ['Garantie Décennale sur pose scellée', 'Normes NF DTU'],
    delay: '2 à 3 semaines',
    image: '/images/renovation.jpg'
  },
  {
    id: 'peinture-ext',
    title: 'Peinture Extérieure & Boiseries',
    category: 'Façades & Détails',
    shortDesc: 'Mise en peinture siloxane des façades, lasures de boiseries, réfection des volets et ferronneries.',
    fullDesc: 'Traitement de haute précision pour boiseries, ferronneries et débords de toit. Application de résines imperméabilisantes protégeant durablement contre les rayons UV.',
    features: [
      'Peintures de façades aux résines siloxanes',
      'Décapage et lasure des volets battants',
      'Traitement anticorrosion des garde-corps',
      'Large sélection de teintes conformes aux Bâtiments de France'
    ],
    benefits: [
      'Résistance extrême aux rayons UV et intempéries',
      'Facilité d\'entretien sur le long terme',
      'Sublimation des éléments extérieurs'
    ],
    guarantees: ['Garantie de tenue 10 ans', 'Peintures éco-responsables A+'],
    delay: '5 à 10 jours',
    image: '/images/before_facade.jpg'
  },
  {
    id: 'electricite',
    title: 'Électricité & Mise aux Normes NF C 15-100',
    category: 'Fluides & Réseaux',
    shortDesc: 'Tableaux électriques divisionnaires, mise en sécurité, éclairage architectural LED et domotique.',
    fullDesc: 'La sécurité électrique est capitale. Nos électriciens procèdent à la mise en conformité certifiée Consuel de vos circuits, la protection différentielle et l\'intégration de luminaires encastrés.',
    features: [
      'Remplacement de tableau électrique et disjoncteurs 30mA',
      'Attestation de conformité officielle Consuel',
      'Éclairage architectural et spots LED basse consommation',
      'Bornes de recharge murales pour véhicules électriques (IRVE)'
    ],
    benefits: [
      'Protection totale contre les risques électriques',
      'Réseau moderne adapté aux équipements contemporains',
      'Maîtrise intelligente de votre consommation'
    ],
    guarantees: ['Garantie Décennale', 'Agrément Consuel'],
    delay: '1 à 2 semaines',
    image: '/images/electricite.jpg'
  },
  {
    id: 'plomberie',
    title: 'Plomberie & Salle de Bains Contemporaine',
    category: 'Fluides & Pièces d\'Eau',
    shortDesc: 'Création complète de salles de bain design, douches à l\'italienne carrelées, tuyauterie et sanitaires.',
    fullDesc: 'Conception sur-mesure de votre espace bien-être. De l\'étanchéité sous carrelage (système SPEC garanti) à la robinetterie encastrée et chauffe-eau thermodynamique.',
    features: [
      'Douche à l\'italienne avec receveur extra-plat et caniveau inox',
      'Meubles vasques suspendus & miroirs LED tactiles',
      'Chauffe-eau thermodynamique à haute performance',
      'Réseaux multicouche sans soudure apparente'
    ],
    benefits: [
      'Étanchéité certifiée zéro fuite',
      'Prestation globale clé en main sans sous-traitant',
      'Confort thermique et esthétique digne des plus grands hôtels'
    ],
    guarantees: ['Garantie Décennale Plomberie', 'Assurance Étanche'],
    delay: '1 à 2 semaines',
    image: '/images/bathroom.jpg'
  }
];

export default function ServicesSection() {
  const [modalItem, setModalItem] = useState<ServiceItem | null>(null);

  return (
    <section id="metiers" className="section">
      <div className="container">
        <div className="section-header-editorial">
          <div className="editorial-tag">SAVOIR-FAIRE DU BÂTIMENT</div>
          <h2 className="editorial-title">
            Les 7 Corps d&apos;État <br />
            <span className="brand-gradient">Maîtrisés par ISOL GROUPE</span>
          </h2>
          <p className="editorial-desc">
            Directement issus de notre savoir-faire d&apos;entreprise générale à Huningue, 
            découvrez nos pôles d&apos;intervention exécutés avec exigence et précision artisanale.
          </p>
        </div>

        {/* Portfolio Gallery */}
        <div className="portfolio-grid">
          {servicesList.map((srv) => (
            <div
              key={srv.id}
              className={`portfolio-card ${srv.featured ? 'featured' : ''}`}
              onClick={() => setModalItem(srv)}
            >
              <Image
                src={srv.image}
                alt={srv.title}
                fill
                className="portfolio-bg-img"
              />
              <div className="portfolio-overlay" />

              <div className="portfolio-content">
                <span className="portfolio-category-tag">{srv.category}</span>
                <h3 className="portfolio-title">{srv.title}</h3>
                <p className="portfolio-desc">{srv.shortDesc}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--isol-blue-light)', fontSize: '13px', fontFamily: 'var(--font-serif-luxury)', letterSpacing: '1px' }}>
                  <span>Découvrir le cahier des charges</span>
                  <ArrowRight size={14} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal Specification Drawer */}
        {modalItem && (
          <div className="service-modal-overlay" onClick={() => setModalItem(null)}>
            <div className="service-modal-dialog" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={() => setModalItem(null)}
                className="service-modal-close"
                aria-label="Fermer la fiche technique"
              >
                <X size={20} />
              </button>

              <span className="editorial-tag" style={{ marginBottom: '8px', display: 'inline-block' }}>
                {modalItem.category}
              </span>
              <h3 style={{ fontSize: '26px', color: 'var(--text-pure)', marginBottom: '16px', fontFamily: 'var(--font-heading)' }}>
                {modalItem.title}
              </h3>

              <p style={{ color: 'var(--text-secondary)', fontSize: '15.5px', lineHeight: '1.7', marginBottom: '28px' }}>
                {modalItem.fullDesc}
              </p>

              <h4 style={{ fontSize: '16px', color: 'var(--isol-blue-light)', marginBottom: '14px', fontFamily: 'var(--font-serif-luxury)', letterSpacing: '1px' }}>
                Prestations &amp; Engagements Inclus :
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '28px' }}>
                {modalItem.features.map((f, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-secondary)', fontSize: '14.5px' }}>
                    <Check size={16} color="var(--isol-green-bright)" style={{ flexShrink: 0 }} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <div className="service-modal-guarantees-grid">
                <div>
                  <span style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Award size={14} color="var(--isol-green-bright)" /> Garanties officielles
                  </span>
                  <p style={{ fontSize: '14px', color: 'var(--text-pure)', fontWeight: 700, marginTop: '4px' }}>
                    {modalItem.guarantees.join(' • ')}
                  </p>
                </div>
                <div>
                  <span style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Clock size={14} color="var(--isol-blue-light)" /> Délai prévisionnel
                  </span>
                  <p style={{ fontSize: '14px', color: 'var(--text-pure)', fontWeight: 700, marginTop: '4px' }}>
                    {modalItem.delay}
                  </p>
                </div>
              </div>

              <div className="service-modal-actions">
                <a
                  href="#estimation"
                  onClick={() => setModalItem(null)}
                  className="btn-brand-primary"
                  style={{ flex: 1, padding: '14px', justifyContent: 'center' }}
                >
                  Demander une étude personnalisée
                </a>
                <a
                  href="tel:0962316540"
                  className="btn-brand-green"
                  style={{ padding: '14px 22px', justifyContent: 'center' }}
                >
                  <Phone size={15} />
                  <span>09 62 31 65 40</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
