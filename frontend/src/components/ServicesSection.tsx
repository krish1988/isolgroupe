'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Check,
  ArrowRight,
  X,
  Clock,
  Award,
  Phone,
  ArrowUpRight,
} from 'lucide-react';

interface ServiceItem {
  id: string;
  group: 'Enveloppe & Énergie' | 'Gros Œuvre' | 'Intérieur & Fluides';
  title: string;
  category: string;
  shortDesc: string;
  fullDesc: string;
  features: string[];
  guarantees: string[];
  delay: string;
  image: string;
  featured?: boolean;
}

const servicesList: ServiceItem[] = [
  {
    id: 'isolation',
    group: 'Enveloppe & Énergie',
    title: "Isolation Thermique par l'Extérieur (ITE)",
    category: 'Haute Efficacité Énergétique',
    shortDesc:
      "Pose d'isolants sous enduit haute performance, suppression de 100% des ponts thermiques et éligibilité MaPrimeRénov'.",
    fullDesc:
      "Véritable manteau protecteur pour votre villa ou immeuble, l'isolation par l'extérieur conjugue économies d'énergie spectaculaires et valorisation architecturale sans empiéter sur vos espaces habitables intérieurs.",
    features: [
      "Isolation Thermique par l'Extérieur (ITE sous enduit armé)",
      'Isolation soufflée des combles perdus & toitures',
      'Suppression intégrale des ponts thermiques de dalles',
      "Accompagnement administratif aux aides de l'État (MaPrimeRénov' & CEE)",
    ],
    guarantees: ['Label RGE Qualibat', 'Garantie Décennale 10 ans', 'Certificats ACERMI'],
    delay: '1 à 3 semaines',
    image: '/images/isolation.jpg',
    featured: true,
  },
  {
    id: 'isolation-interieure',
    group: 'Enveloppe & Énergie',
    title: 'Isolation Thermique & Phonique Intérieure (ITI)',
    category: 'Confort Thermique & Acoustique',
    shortDesc:
      "Doublage isolant des murs, combles aménageables, cloisons acoustiques et plafonds haute performance sans modifier la façade.",
    fullDesc:
      "Idéale pour les appartements, maisons de caractère ou façades préservées, l'isolation thermique et phonique par l'intérieur (ITI) améliore immédiatement le confort été comme hiver tout en renforçant l'isolation acoustique et la finition de vos pièces.",
    features: [
      'Doublage thermique & phonique des murs (laine de verre, laine de roche ou biosourcé)',
      'Isolation des combles aménageables, rampants de toiture & faux plafonds',
      'Isolation des planchers bas, garages et caves',
      'Pare-vapeur continu, plaques BA13 acoustiques/hydrofuges & bandes prêtes à peindre',
    ],
    guarantees: ['Label RGE Qualibat', 'Garantie Décennale 10 ans', 'Certificats ACERMI'],
    delay: '1 à 2 semaines',
    image: '/images/isolation-interieure.jpg',
  },
  {
    id: 'ravalement',
    group: 'Enveloppe & Énergie',
    title: 'Ravalement & Traitement de Façade',
    category: 'Enveloppe & Façade',
    shortDesc:
      'Nettoyage haute pression, traitement curatif fongicide, réparation armée des fissures et enduits talochés.',
    fullDesc:
      'Nous redonnons noblesse et protection à vos façades grâce à des enduits minéraux hydrofuges microporeux résistant aux cycles de gel et intempéries.',
    features: [
      'Nettoyage vapeur et décapage minutieux',
      'Traitement fongicide et anti-mousse préventif',
      'Rebouchage armé des fissures structurelles',
      'Enduits monocouches projetés et talochés',
    ],
    guarantees: ['Garantie Décennale SMABTP', 'Enduits certifiés CSTB'],
    delay: '1 à 2 semaines',
    image: '/images/after_facade.jpg',
  },
  {
    id: 'maconnerie',
    group: 'Gros Œuvre',
    title: 'Maçonnerie Générale & Gros Œuvre',
    category: 'Gros Œuvre & Structure',
    shortDesc:
      'Fondations, ouvertures de murs porteurs avec poutrelles IPN, extensions béton et surélévations.',
    fullDesc:
      "De l'agrandissement de votre demeure à l'abattage d'un mur porteur avec calculs de descente de charge, nos maçons expérimentés garantissent une rigidité absolue conforme aux Eurocodes.",
    features: [
      'Fondations et dalles en béton armé',
      "Ouverture de murs porteurs & pose d'IPN certifiée",
      "Murs de clôture & perrons d'accès maçonnés",
      'Surélévations et extensions de maisons individuelles',
    ],
    guarantees: ['Garantie Décennale 10 ans', 'Assurance RC Professionnelle'],
    delay: '2 à 4 semaines',
    image: '/images/hero.jpg',
  },
  {
    id: 'renovation-int',
    group: 'Intérieur & Fluides',
    title: 'Rénovation Mur & Sol Intérieur',
    category: 'Second Œuvre & Finitions',
    shortDesc:
      'Pose de carrelage XXL grand format, parquets massifs, plâtrerie acoustique et peintures velours.',
    fullDesc:
      'Nos artisans métamorphosent vos espaces de vie. Ragréages autolissants, parquets en chevrons, carrelages rectifiés grand format et finitions de peinture soignées.',
    features: [
      'Carrelage grand format et faïence rectifiée',
      'Parquet massif, contrecollé ou vinyle LVT haut de gamme',
      'Plâtrerie, faux plafonds et cloisons phoniques BA13',
      'Peintures intérieures mates, satinées et velours',
    ],
    guarantees: ['Garantie Décennale sur pose scellée', 'Normes NF DTU'],
    delay: '2 à 3 semaines',
    image: '/images/renovation.jpg',
  },
  {
    id: 'peinture-ext',
    group: 'Enveloppe & Énergie',
    title: 'Peinture Extérieure & Boiseries',
    category: 'Façades & Détails',
    shortDesc:
      'Mise en peinture siloxane des façades, lasures de boiseries, réfection des volets et ferronneries.',
    fullDesc:
      'Traitement de haute précision pour boiseries, ferronneries et débords de toit. Application de résines imperméabilisantes protégeant durablement contre les rayons UV.',
    features: [
      'Peintures de façades aux résines siloxanes',
      'Décapage et lasure des volets battants',
      'Traitement anticorrosion des garde-corps',
      'Large sélection de teintes conformes aux Bâtiments de France',
    ],
    guarantees: ['Garantie de tenue 10 ans', 'Peintures éco-responsables A+'],
    delay: '5 à 10 jours',
    image: '/images/before_facade.jpg',
  },
  {
    id: 'electricite',
    group: 'Intérieur & Fluides',
    title: 'Électricité & Mise aux Normes NF C 15-100',
    category: 'Fluides & Réseaux',
    shortDesc:
      'Tableaux électriques divisionnaires, mise en sécurité, éclairage architectural LED et domotique.',
    fullDesc:
      "La sécurité électrique est capitale. Nos électriciens procèdent à la mise en conformité certifiée Consuel de vos circuits, la protection différentielle et l'intégration de luminaires encastrés.",
    features: [
      'Remplacement de tableau électrique et disjoncteurs 30mA',
      'Attestation de conformité officielle Consuel',
      'Éclairage architectural et spots LED basse consommation',
      'Bornes de recharge murales pour véhicules électriques (IRVE)',
    ],
    guarantees: ['Garantie Décennale', 'Agrément Consuel'],
    delay: '1 à 2 semaines',
    image: '/images/electricite.jpg',
  },
  {
    id: 'plomberie',
    group: 'Intérieur & Fluides',
    title: 'Plomberie & Salle de Bains Contemporaine',
    category: "Fluides & Pièces d'Eau",
    shortDesc:
      "Création complète de salles de bain design, douches à l'italienne carrelées, tuyauterie et sanitaires.",
    fullDesc:
      "Conception sur-mesure de votre espace bien-être. De l'étanchéité sous carrelage (système SPEC garanti) à la robinetterie encastrée et chauffe-eau thermodynamique.",
    features: [
      "Douche à l'italienne avec receveur extra-plat et caniveau inox",
      'Meubles vasques suspendus & miroirs LED tactiles',
      'Chauffe-eau thermodynamique à haute performance',
      'Réseaux multicouche sans soudure apparente',
    ],
    guarantees: ['Garantie Décennale Plomberie', 'Assurance Étanche'],
    delay: '1 à 2 semaines',
    image: '/images/bathroom.jpg',
  },
];

const SERVICE_GROUPS = ['Tous', 'Enveloppe & Énergie', 'Gros Œuvre', 'Intérieur & Fluides'] as const;

export default function ServicesSection() {
  const [activeGroup, setActiveGroup] = useState<string>('Tous');
  const [modalItem, setModalItem] = useState<ServiceItem | null>(null);

  const visibleServices =
    activeGroup === 'Tous'
      ? servicesList
      : servicesList.filter((s) => s.group === activeGroup);

  return (
    <section id="metiers" className="section">
      <div className="container">
        <div className="section-header-editorial">
          <div className="lp-eyebrow">
            <span className="lp-eyebrow-dot" />
            <span>SAVOIR-FAIRE DU BÂTIMENT</span>
          </div>
          <h2 className="lp-title">
            Les 8 Corps d&apos;État <br />
            <span className="brand-gradient">Maîtrisés par ISOL GROUPE</span>
          </h2>
          <p className="lp-subtitle">
            Directement issus de notre savoir-faire d&apos;entreprise générale à Huningue,
            découvrez nos pôles d&apos;intervention exécutés avec exigence et précision artisanale.
          </p>
        </div>

        {/* Category Filter Bar */}
        <div className="gallery-filters-bar">
          {SERVICE_GROUPS.map((grp) => {
            const count =
              grp === 'Tous'
                ? servicesList.length
                : servicesList.filter((s) => s.group === grp).length;
            return (
              <button
                key={grp}
                type="button"
                onClick={() => setActiveGroup(grp)}
                className={`gallery-filter-pill ${activeGroup === grp ? 'active' : ''}`}
              >
                <span>{grp}</span>
                <span className="gallery-filter-count">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Portfolio Grid */}
        <div className="portfolio-grid">
          {visibleServices.map((srv) => (
            <div
              key={srv.id}
              className={`portfolio-card ${srv.featured && activeGroup === 'Tous' ? 'featured' : ''}`}
              onClick={() => setModalItem(srv)}
            >
              <Image
                src={srv.image}
                alt={srv.title}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="portfolio-bg-img"
              />
              <div className="portfolio-overlay" />

              {/* Top Delay & Arrow Badges */}
              <div className="gallery-photo-top">
                <span className="gallery-cat-badge">{srv.delay}</span>
                <span className="gallery-expand-btn" aria-hidden="true">
                  <ArrowUpRight size={16} />
                </span>
              </div>

              <div className="portfolio-content">
                <span className="portfolio-category-tag">{srv.category}</span>
                <h3 className="portfolio-title">{srv.title}</h3>
                <p className="portfolio-desc">{srv.shortDesc}</p>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    color: '#93c5fd',
                    fontSize: '13px',
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 700,
                  }}
                >
                  <span>Découvrir le cahier des charges</span>
                  <ArrowRight size={14} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Upgraded Modal Specification Drawer with Image Banner */}
        {modalItem && (
          <div className="service-modal-overlay" onClick={() => setModalItem(null)}>
            <div className="service-modal-dialog" onClick={(e) => e.stopPropagation()} style={{ padding: 0, overflow: 'hidden' }}>
              <div style={{ position: 'relative', height: '210px', width: '100%' }}>
                <Image
                  src={modalItem.image}
                  alt={modalItem.title}
                  fill
                  sizes="720px"
                  style={{ objectFit: 'cover' }}
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(7,12,24,0.2) 0%, rgba(7,12,24,0.85) 100%)' }} />
                <button
                  onClick={() => setModalItem(null)}
                  className="service-modal-close"
                  aria-label="Fermer la fiche technique"
                >
                  <X size={20} />
                </button>
                <div style={{ position: 'absolute', bottom: '18px', left: '28px', right: '28px' }}>
                  <span className="gallery-cat-badge" style={{ marginBottom: '8px' }}>
                    {modalItem.category}
                  </span>
                  <h3 style={{ fontSize: '24px', color: '#ffffff', fontFamily: 'var(--font-heading)', lineHeight: 1.2 }}>
                    {modalItem.title}
                  </h3>
                </div>
              </div>

              <div style={{ padding: '28px 32px 32px 32px', maxHeight: 'calc(90vh - 210px)', overflowY: 'auto' }}>
                <p style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: 1.7, marginBottom: '24px' }}>
                  {modalItem.fullDesc}
                </p>

                <h4 style={{ fontSize: '14px', color: 'var(--isol-blue)', marginBottom: '12px', fontFamily: 'var(--font-heading)', textTransform: 'uppercase', letterSpacing: '1px' }}>
                  Prestations &amp; Engagements Inclus :
                </h4>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
                  {modalItem.features.map((f, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-primary)', fontSize: '14.5px' }}>
                      <Check size={16} color="var(--isol-green-bright)" style={{ flexShrink: 0 }} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <div className="service-modal-guarantees-grid" style={{ marginBottom: '24px' }}>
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
                      <Clock size={14} color="var(--isol-blue)" /> Délai prévisionnel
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
                    className="lp-btn-primary"
                    style={{ flex: 1, padding: '14px 20px' }}
                  >
                    <span>Demander une étude personnalisée</span>
                    <ArrowRight size={15} />
                  </a>
                  <a href="tel:0962316540" className="lp-btn-green" style={{ padding: '14px 22px' }}>
                    <Phone size={15} />
                    <span>09 62 31 65 40</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
