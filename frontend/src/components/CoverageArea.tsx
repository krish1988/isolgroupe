'use client';

import React from 'react';
import { MapPin, Navigation, Compass, CheckCircle2, Phone, Globe, Mail } from 'lucide-react';

export default function CoverageArea() {
  const sectors = [
    'Huningue (68330) - Siège',
    'Saint-Louis (68300)',
    'Village-Neuf & Kembs',
    'Blotzheim & Sierentz',
    'Hésingue & Buschwiller',
    'Altkirch & Pays du Sundgau',
    'Mulhouse Agglomération (68100)',
    'Région Frontalière Bâle / Basel (CH)'
  ];

  return (
    <section id="secteur" className="section" style={{ background: 'var(--bg-section-alt)' }}>
      <div className="container">
        <div className="coverage-prestige-card">
          <div className="coverage-inner-grid">
            <div>
              <div className="editorial-tag" style={{ marginBottom: '14px' }}>
                ANCRAGE LOCAL &amp; RÉGIONAL
              </div>

              <h2 style={{ fontSize: '36px', color: 'var(--text-pure)', marginBottom: '18px', lineHeight: '1.25', fontFamily: 'var(--font-heading)' }}>
                Notre Atelier à <span style={{ color: 'var(--isol-blue-light)' }}>Huningue</span> au Cœur des Trois Frontières
              </h2>

              <p style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: '1.7', marginBottom: '26px' }}>
                Implanté au <strong>1 rue du raisin, 68330 Huningue</strong>, ISOL GROUPE déploie ses compagnons 
                sur l&apos;ensemble du Sud-Alsace, le Pays de Saint-Louis, Mulhouse et les propriétés frontalières 
                avec la Suisse (Bâle / Basel).
              </p>

              <div className="coverage-sectors-grid">
                {sectors.map((sec, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13.5px', color: 'var(--text-primary)' }}>
                    <CheckCircle2 size={15} color="var(--isol-green-bright)" style={{ flexShrink: 0 }} />
                    <span>{sec}</span>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                <a href="tel:0962316540" className="btn-brand-primary">
                  <Phone size={15} />
                  <span>09 62 31 65 40</span>
                </a>
                <a href="#contact" className="btn-brand-outline">
                  <MapPin size={15} />
                  <span>Venir à l&apos;Atelier</span>
                </a>
              </div>
            </div>

            {/* Atelier Card */}
            <div className="coverage-atelier-box">
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '22px' }}>
                <div style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: '12px',
                  background: 'rgba(13, 91, 189, 0.14)',
                  border: '1px solid var(--isol-blue-border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--isol-blue-light)'
                }}>
                  <Compass size={24} />
                </div>
                <div>
                  <h4 style={{ fontSize: '18px', color: 'var(--text-pure)', fontFamily: 'var(--font-heading)' }}>Bureau &amp; Atelier</h4>
                  <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>1 rue du raisin, 68330 Huningue</p>
                </div>
              </div>

              <div style={{
                background: 'var(--bg-surface-elevated)',
                border: '1px dashed var(--isol-blue-border)',
                borderRadius: 'var(--radius-md)',
                padding: '24px',
                textAlign: 'center',
                marginBottom: '24px'
              }}>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)', fontFamily: 'var(--font-serif-luxury)', letterSpacing: '1.5px', marginBottom: '8px' }}>
                  Périmètre d&apos;intervention :
                </div>
                <div style={{ fontSize: '32px', fontWeight: 800, color: 'var(--isol-blue-light)', fontFamily: 'var(--font-heading)' }}>
                  50 km autour d&apos;Huningue
                </div>
                <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)', marginTop: '6px' }}>
                  Déplacement préalable et métrés sans frais d&apos;approche
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '13.5px', color: 'var(--text-primary)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--border-hairline)' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Délai visite métreur :</span>
                  <strong style={{ color: 'var(--isol-green-bright)' }}>Sous 24 à 48h</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--border-hairline)' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Permanence téléphonique :</span>
                  <strong style={{ color: 'var(--text-pure)' }}>Lun - Sam : 7h30 - 19h00</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Prise en charge frontalière :</span>
                  <strong style={{ color: 'var(--isol-green-bright)' }}>Suisse &amp; Allemagne</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
