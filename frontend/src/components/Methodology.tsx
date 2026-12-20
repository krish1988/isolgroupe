'use client';

import React from 'react';
import { ClipboardCheck, Calculator, HardHat, ShieldCheck } from 'lucide-react';

export default function Methodology() {
  const steps = [
    {
      num: '01',
      tag: 'Gratuit • 24h',
      title: 'Diagnostic & Métrés sur Site',
      desc: 'Déplacement gratuit de notre métreur à Huningue, dans le Sud-Alsace ou le secteur frontalier. Étude thermographique, relevés précis et écoute de vos exigences.',
      icon: <ClipboardCheck size={20} />,
      green: false,
    },
    {
      num: '02',
      tag: 'Aides RGE incluses',
      title: 'Chiffrage & Optimisation RGE',
      desc: "Transmission d'un devis ferme et contractuel sous 24 à 48h. Montage direct de vos dossiers d'aides de l'État (MaPrimeRénov' et CEE) pour minimiser votre reste à charge.",
      icon: <Calculator size={20} />,
      green: true,
    },
    {
      num: '03',
      tag: 'Équipes internes',
      title: "Maîtrise d'Œuvre par nos Artisans",
      desc: "Exécution rigoureuse sans sous-traitance opaque. Calendrier d'intervention verrouillé, protection soignée des abords et réunions de chantier régulières.",
      icon: <HardHat size={20} />,
      green: false,
    },
    {
      num: '04',
      tag: 'Assurance 10 Ans',
      title: 'Réception & Garantie Décennale',
      desc: "Procès-verbal de fin de travaux sans réserve. Remise officielle de l'attestation d'assurance Garantie Décennale SMABTP 10 ans pour une protection patrimoniale intégrale.",
      icon: <ShieldCheck size={20} />,
      green: true,
    },
  ];

  return (
    <section id="methode" className="section" style={{ background: 'var(--bg-section-alt)' }}>
      <div className="container">
        <div className="section-header-editorial">
          <div className="lp-eyebrow">
            <span className="lp-eyebrow-dot" />
            <span>PROCESSUS &amp; EXIGENCE</span>
          </div>
          <h2 className="lp-title">
            La Rigueur ISOL GROUPE en <br />
            <span className="brand-gradient">4 Temps Forts</span>
          </h2>
          <p className="lp-subtitle">
            Une méthodologie transparente éprouvée sur des centaines de chantiers dans le Haut-Rhin,
            garantissant une livraison sans retard ni mauvaise surprise financière.
          </p>
        </div>

        <div className="lp-timeline-grid">
          <div className="lp-timeline-line" aria-hidden="true" />
          {steps.map((st) => (
            <div key={st.num} className="lp-timeline-card">
              <div className="lp-timeline-head">
                <div className={`lp-timeline-num ${st.green ? 'green' : ''}`}>
                  {st.num}
                </div>
                <span className="lp-timeline-pill">{st.tag}</span>
              </div>

              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  color: st.green ? 'var(--isol-green-bright)' : 'var(--isol-blue)',
                  marginBottom: '10px',
                }}
              >
                {st.icon}
                <h3 style={{ fontSize: '18px', color: 'var(--text-pure)', fontFamily: 'var(--font-heading)' }}>
                  {st.title}
                </h3>
              </div>

              <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.68 }}>
                {st.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
