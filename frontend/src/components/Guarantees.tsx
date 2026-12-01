'use client';

import React from 'react';
import { ShieldCheck, Award, FileCheck2, Clock, Sparkles } from 'lucide-react';

export default function Guarantees() {
  const pillars = [
    {
      icon: <ShieldCheck size={30} color="var(--isol-blue)" />,
      title: 'Garantie Décennale 10 Ans',
      desc: 'Tous vos travaux de gros œuvre, maçonnerie, ravalement et isolation thermique sont couverts par notre contrat d\'assurance décennale SMABTP nominatif.',
      tag: 'Sécurité Totale'
    },
    {
      icon: <Award size={30} color="var(--isol-green)" />,
      title: 'Label RGE Qualibat',
      desc: 'Ouvrez droit aux subventions publiques de l\'Anah (MaPrimeRénov\', primes CEE, Éco-PTZ à taux zéro et TVA réduite à 5,5%) pour l\'isolation extérieure.',
      tag: 'Aides de l\'État'
    },
    {
      icon: <Clock size={30} color="var(--isol-blue-bright)" />,
      title: 'Respect Contractuel des Délais',
      desc: 'Calendrier d\'exécution fixé par écrit avant l\'ouverture de chantier. Nous planifions précisément chaque étape pour éviter tout temps mort.',
      tag: 'Engagement Écrit'
    },
    {
      icon: <FileCheck2 size={30} color="var(--isol-blue)" />,
      title: 'Devis Précis Sans Surprise',
      desc: 'Tarification claire et ferme, détaillée poste par poste. Visite préalable sur site gratuite à Huningue et dans tout le Haut-Rhin (68).',
      tag: '100% Transparent'
    }
  ];

  return (
    <section id="garanties" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <div className="badge-tag">
            <Sparkles size={14} />
            <span>SÉRÉNITÉ &amp; CONFIANCE</span>
          </div>
          <h2 className="section-title">
            Les garanties contractuelles d&apos;<span className="blue">ISOL GROUPE</span>
          </h2>
          <p className="section-subtitle">
            Basés au 1 rue du raisin à Huningue, nous mettons un point d&apos;honneur à allier 
            rigueur technique, respect des normes DTU et tranquillité d&apos;esprit pour chaque propriétaire.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '24px'
        }}>
          {pillars.map((item, idx) => (
            <div key={idx} className="card-clean" style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: '18px'
              }}>
                <div style={{
                  width: '54px',
                  height: '54px',
                  borderRadius: '14px',
                  background: 'var(--bg-page)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1px solid var(--border-light)'
                }}>
                  {item.icon}
                </div>

                <span style={{
                  fontSize: '11px',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  padding: '4px 10px',
                  borderRadius: '9999px',
                  background: 'var(--bg-page)',
                  color: 'var(--text-muted)',
                  border: '1px solid var(--border-light)'
                }}>
                  {item.tag}
                </span>
              </div>

              <h3 style={{ fontSize: '18px', color: 'var(--text-title)', marginBottom: '10px' }}>
                {item.title}
              </h3>

              <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: '1.65', flex: 1 }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
