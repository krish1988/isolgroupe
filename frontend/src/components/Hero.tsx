'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ShieldCheck, Phone, ArrowRight, Award, MapPin, Sparkles } from 'lucide-react';

export default function Hero() {
  const [activeHud, setActiveHud] = useState(0);

  const hudTabs = [
    {
      idx: '01',
      title: 'Isolation ITE & Façade',
      tagline: 'Jusqu\'à 40% d\'économies thermiques',
      img: '/images/hero.jpg'
    },
    {
      idx: '02',
      title: 'Maçonnerie & Gros Œuvre',
      tagline: 'Extensions, fondations & ouvertures IPN',
      img: '/images/after_facade.jpg'
    },
    {
      idx: '03',
      title: 'Rénovation & Fluides',
      tagline: 'Carrelage, électricité & pièces d\'eau',
      img: '/images/renovation.jpg'
    }
  ];

  return (
    <section className="hero-cinematic">
      {/* Full-bleed Cinematic Background Image */}
      <div className="hero-bg-container">
        <Image
          src={hudTabs[activeHud].img}
          alt="ISOL GROUPE Réalisations de Prestige"
          fill
          priority
          className="hero-bg-image"
        />
        <div className="hero-overlay-cinematic" />
      </div>

      <div className="container hero-content">
        {/* Brand Architectural Badge */}
        <div className="hero-badge-brand">
          <Sparkles size={14} color="var(--isol-blue-light)" />
          <span>VOS PROJETS, NOTRE EXPERTISE • HUNINGUE (68)</span>
        </div>

        {/* Editorial Headline with Signature Logo Colors */}
        <h1 className="hero-headline-cinematic">
          L&apos;Excellence du Bâtiment &amp; de <br />
          <span className="brand-gradient">l&apos;Isolation Thermique</span>
        </h1>

        <p className="hero-subheadline-cinematic">
          Entreprise générale du bâtiment à Huningue (68330). Maçonnerie, ravalement de façade, 
          isolation ITE certifiée RGE et rénovation globale de prestige dans le Haut-Rhin et la région frontalière de Bâle.
        </p>

        {/* CTAs using Logo Brand Colors */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '18px', flexWrap: 'wrap', marginBottom: '36px' }}>
          <a href="#estimation" className="btn-brand-primary">
            <span>Simuler mon Projet &amp; Devis</span>
            <ArrowRight size={16} />
          </a>

          <a href="tel:0962316540" className="btn-brand-green">
            <Phone size={16} />
            <span>09 62 31 65 40</span>
          </a>
        </div>

        {/* Key Credentials Strip */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '36px',
          flexWrap: 'wrap',
          fontSize: '13.5px',
          color: 'var(--text-secondary)',
          fontFamily: 'var(--font-serif-luxury)',
          letterSpacing: '1px'
        }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ShieldCheck size={16} color="var(--isol-blue-light)" />
            Garantie Décennale 10 Ans
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Award size={16} color="var(--isol-green-bright)" />
            Qualification RGE Qualibat
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <MapPin size={16} color="var(--isol-blue-light)" />
            Atelier à Huningue (68330)
          </span>
        </div>

        {/* Interactive HUD Bar */}
        <div className="hero-hud-bar">
          {hudTabs.map((tab, idx) => (
            <div
              key={idx}
              onClick={() => setActiveHud(idx)}
              className={`hero-hud-card ${activeHud === idx ? 'active' : ''}`}
            >
              <div style={{
                fontFamily: 'var(--font-serif-luxury)',
                fontSize: '18px',
                fontWeight: 800,
                color: activeHud === idx ? 'var(--isol-green-bright)' : 'var(--text-muted)'
              }}>
                {tab.idx}
              </div>
              <div>
                <h4 style={{
                  fontSize: '15px',
                  color: activeHud === idx ? 'var(--text-pure)' : 'var(--text-secondary)',
                  marginBottom: '2px',
                  fontFamily: 'var(--font-heading)'
                }}>
                  {tab.title}
                </h4>
                <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                  {tab.tagline}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
