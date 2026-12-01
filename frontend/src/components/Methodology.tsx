'use client';

import React from 'react';
import { ClipboardCheck, Calculator, HardHat, ShieldCheck } from 'lucide-react';

export default function Methodology() {
  const steps = [
    {
      num: '01',
      title: 'Diagnostic & Métrés sur Site',
      desc: 'Déplacement gratuit de notre métreur à Huningue, dans le Sud-Alsace ou le secteur frontalier. Étude thermographique, relevés précis et écoute de vos exigences.',
      icon: <ClipboardCheck size={26} color="var(--isol-blue-bright)" />,
      badgeBg: 'rgba(13, 91, 189, 0.12)',
      badgeBorder: '1px solid var(--isol-blue-border)'
    },
    {
      num: '02',
      title: 'Chiffrage & Optimisation RGE',
      desc: 'Transmission d\'un devis ferme et contractuel sous 24 à 48h. Montage direct de vos dossiers d\'aides de l\'État (MaPrimeRénov\' et CEE) pour minimiser votre reste à charge.',
      icon: <Calculator size={26} color="var(--isol-green-bright)" />,
      badgeBg: 'rgba(22, 163, 74, 0.12)',
      badgeBorder: '1px solid var(--isol-green-border)'
    },
    {
      num: '03',
      title: 'Maîtrise d\'Œuvre par nos Artisans',
      desc: 'Exécution rigoureuse sans sous-traitance opaque. Calendrier d\'intervention verrouillé, protection soignée des abords et réunions de chantier régulières.',
      icon: <HardHat size={26} color="var(--isol-blue-light)" />,
      badgeBg: 'rgba(13, 91, 189, 0.12)',
      badgeBorder: '1px solid var(--isol-blue-border)'
    },
    {
      num: '04',
      title: 'Réception & Garantie Décennale',
      desc: 'Procès-verbal de fin de travaux sans réserve. Remise officielle de l\'attestation d\'assurance Garantie Décennale SMABTP 10 ans pour une protection patrimoniale intégrale.',
      icon: <ShieldCheck size={26} color="var(--isol-green-light)" />,
      badgeBg: 'rgba(22, 163, 74, 0.12)',
      badgeBorder: '1px solid var(--isol-green-border)'
    }
  ];

  return (
    <section id="methode" className="section" style={{ background: 'var(--bg-section-alt)' }}>
      <div className="container">
        <div className="section-header-editorial">
          <div className="editorial-tag">PROCESSUS &amp; EXIGENCE</div>
          <h2 className="editorial-title">
            La Rigueur ISOL GROUPE en <br />
            <span className="brand-gradient">4 Temps Forts</span>
          </h2>
          <p className="editorial-desc">
            Une méthodologie transparente éprouvée sur des centaines de chantiers dans le Haut-Rhin, 
            garantissant une livraison sans retard ni mauvaise surprise financière.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '24px'
        }}>
          {steps.map((st, i) => (
            <div key={i} className="card-prestige" style={{ position: 'relative', overflow: 'hidden' }}>
              <div style={{
                position: 'absolute',
                top: '16px',
                right: '20px',
                fontSize: '44px',
                fontWeight: 900,
                color: i % 2 === 0 ? 'rgba(13, 91, 189, 0.18)' : 'rgba(22, 163, 74, 0.18)',
                fontFamily: 'var(--font-serif-luxury)',
                lineHeight: 1
              }}>
                {st.num}
              </div>

              <div style={{
                width: '56px',
                height: '56px',
                borderRadius: '12px',
                background: st.badgeBg,
                border: st.badgeBorder,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '22px'
              }}>
                {st.icon}
              </div>

              <h3 style={{ fontSize: '18px', color: 'var(--text-pure)', marginBottom: '12px', fontFamily: 'var(--font-heading)' }}>
                {st.title}
              </h3>

              <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.7' }}>
                {st.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
