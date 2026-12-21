'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import {
  ShieldCheck,
  Phone,
  ArrowRight,
  Award,
  TrendingDown,
  Building2,
  Star,
} from 'lucide-react';

export default function Hero() {
  const [activeHud, setActiveHud] = useState(0);

  const hudTabs = [
    {
      idx: '01',
      title: 'Isolation ITE & Façade',
      tagline: "Jusqu'à 40% d'économies thermiques",
      img: '/images/hero.jpg',
    },
    {
      idx: '02',
      title: 'Maçonnerie & Gros Œuvre',
      tagline: 'Extensions, fondations & ouvertures IPN',
      img: '/images/after_facade.jpg',
    },
    {
      idx: '03',
      title: 'Rénovation & Fluides',
      tagline: "Carrelage, électricité & pièces d'eau",
      img: '/images/renovation.jpg',
    },
  ];

  // Subtle automatic showcase rotation every 7s unless user interacts
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveHud((prev) => (prev + 1) % hudTabs.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [hudTabs.length]);

  return (
    <div className="lp-hero-wrap">
      <section className="lp-hero">
        {/* Full-bleed Visible Architectural Background Image */}
        <div className="lp-hero-bg">
          <Image
            src={hudTabs[activeHud].img}
            alt="ISOL GROUPE Réalisations de Prestige"
            fill
            priority
            sizes="100vw"
            className="lp-hero-bg-img"
          />
          <div className="lp-hero-scrim" />
        </div>

        <div className="container lp-hero-inner">
          <div className="lp-hero-pill">
            <span className="lp-eyebrow-dot" />
            <span>VOS PROJETS, NOTRE EXPERTISE • HUNINGUE (68)</span>
          </div>

          <h1 className="lp-hero-headline">
            L&apos;Excellence du Bâtiment &amp; de <br />
            <span>l&apos;Isolation Thermique</span>
          </h1>

          <p className="lp-hero-sub">
            Entreprise générale du bâtiment à Huningue (68330). Maçonnerie, ravalement de façade,
            isolation extérieure (ITE) &amp; intérieure (ITI) certifiée RGE et rénovation globale de prestige dans le Haut-Rhin et la région frontalière de Bâle.
          </p>

          <div className="lp-hero-ctas">
            <a href="#estimation" className="lp-btn-primary">
              <span>Simuler mon Projet &amp; Devis</span>
              <ArrowRight size={16} />
            </a>
            <a href="tel:0962316540" className="lp-btn-green">
              <Phone size={16} />
              <span>09 62 31 65 40</span>
            </a>
          </div>

          {/* Interactive 3-Pillar Project Switcher Bar */}
          <div className="lp-hero-hud">
            {hudTabs.map((tab, idx) => (
              <button
                key={tab.idx}
                type="button"
                onClick={() => setActiveHud(idx)}
                className={`lp-hero-hud-tab ${activeHud === idx ? 'active' : ''}`}
              >
                <span className="lp-hero-hud-num">{tab.idx}</span>
                <div style={{ minWidth: 0 }}>
                  <div
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '15px',
                      fontWeight: 700,
                      color: activeHud === idx ? 'var(--text-pure)' : 'var(--text-secondary)',
                      marginBottom: '2px',
                    }}
                  >
                    {tab.title}
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.35 }}>
                    {tab.tagline}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Overlapping 4-KPI Architectural Trust Ribbon */}
      <div className="container lp-kpi-ribbon-wrap">
        <div className="lp-kpi-ribbon">
          <div className="lp-kpi-item">
            <div className="lp-kpi-icon blue">
              <Building2 size={22} />
            </div>
            <div>
              <div className="lp-kpi-val">8 Métiers</div>
              <div className="lp-kpi-label">Interlocuteur unique clé en main</div>
            </div>
          </div>

          <div className="lp-kpi-item">
            <div className="lp-kpi-icon green">
              <TrendingDown size={22} />
            </div>
            <div>
              <div className="lp-kpi-val">-40%</div>
              <div className="lp-kpi-label">Économies chauffage (ITE RGE)</div>
            </div>
          </div>

          <div className="lp-kpi-item">
            <div className="lp-kpi-icon blue">
              <ShieldCheck size={22} />
            </div>
            <div>
              <div className="lp-kpi-val">10 Ans</div>
              <div className="lp-kpi-label">Garantie Décennale SMABTP</div>
            </div>
          </div>

          <div className="lp-kpi-item">
            <div className="lp-kpi-icon green">
              <Award size={22} />
            </div>
            <div>
              <div className="lp-kpi-val" style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                4.9/5 <Star size={16} fill="#f59e0b" color="#f59e0b" />
              </div>
              <div className="lp-kpi-label">Qualification RGE Qualibat</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
