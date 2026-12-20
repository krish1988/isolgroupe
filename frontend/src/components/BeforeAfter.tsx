'use client';

import React, { useState, useRef, useCallback } from 'react';
import Image from 'next/image';
import { ChevronsLeftRight, TrendingUp, ShieldCheck, CheckCircle } from 'lucide-react';

export default function BeforeAfter() {
  const [sliderPos, setSliderPos] = useState(50);
  const [dragging, setDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const width = rect.width;
    const posPercent = Math.max(0, Math.min(100, (x / width) * 100));
    setSliderPos(posPercent);
  }, []);

  return (
    <section id="showcase" className="section" style={{ background: 'var(--bg-section-alt)' }}>
      <div className="container">
        <div className="section-header-editorial">
          <div className="lp-eyebrow">
            <span className="lp-eyebrow-dot" />
            <span>DÉMONSTRATION TECHNIQUE</span>
          </div>
          <h2 className="lp-title">
            La Transformation d&apos;une Demeure : <br />
            <span className="brand-gradient">Avant &amp; Après Travaux</span>
          </h2>
          <p className="lp-subtitle">
            Glissez le curseur pour apprécier le saut esthétique et la performance d&apos;une isolation thermique extérieure (ITE).
            ISOL GROUPE redonne son éclat originel à votre façade tout en éradiquant les passoires énergétiques.
          </p>
        </div>

        {/* Interactive Before / After Showcase Slider */}
        <div
          ref={containerRef}
          className="ba-prestige-wrap"
          onMouseDown={(e) => {
            setDragging(true);
            handleMove(e.clientX);
          }}
          onMouseUp={() => setDragging(false)}
          onMouseLeave={() => setDragging(false)}
          onMouseMove={(e) => dragging && handleMove(e.clientX)}
          onTouchStart={(e) => handleMove(e.touches[0].clientX)}
          onTouchMove={(e) => handleMove(e.touches[0].clientX)}
        >
          {/* BEFORE IMAGE */}
          <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            <Image
              src="/images/before_facade.jpg"
              alt="Maison avant rénovation et ravalement"
              fill
              sizes="(max-width: 1200px) 100vw, 1160px"
              className="ba-prestige-image"
            />
            <span className="ba-badge-luxury before">
              Avant : Façade altérée &amp; pertes de chaleur
            </span>
          </div>

          {/* AFTER IMAGE */}
          <div className="ba-prestige-clip" style={{ width: `${sliderPos}%` }}>
            <div
              style={{
                position: 'relative',
                width: containerRef.current ? `${containerRef.current.clientWidth}px` : '1160px',
                height: '100%',
              }}
            >
              <Image
                src="/images/after_facade.jpg"
                alt="Maison après isolation extérieure et ravalement ISOL GROUPE"
                fill
                sizes="(max-width: 1200px) 100vw, 1160px"
                className="ba-prestige-image"
              />
            </div>
            <span className="ba-badge-luxury after">
              Après : ITE 140mm &amp; Ravalement ISOL GROUPE
            </span>
          </div>

          {/* Draggable Divider */}
          <div className="ba-prestige-divider" style={{ left: `${sliderPos}%` }}>
            <div className="ba-prestige-handle">
              <ChevronsLeftRight size={22} color="var(--isol-blue-bright)" />
            </div>
          </div>
        </div>

        {/* Quick Compare Preset Pills */}
        <div className="lp-ba-controls">
          <button
            type="button"
            onClick={() => setSliderPos(5)}
            className={`lp-ba-preset-btn ${sliderPos <= 15 ? 'active' : ''}`}
          >
            Voir Avant (100%)
          </button>
          <button
            type="button"
            onClick={() => setSliderPos(50)}
            className={`lp-ba-preset-btn ${sliderPos > 15 && sliderPos < 85 ? 'active' : ''}`}
          >
            Comparatif 50 / 50
          </button>
          <button
            type="button"
            onClick={() => setSliderPos(95)}
            className={`lp-ba-preset-btn ${sliderPos >= 85 ? 'active' : ''}`}
          >
            Voir Après ITE (100%)
          </button>
        </div>

        {/* 3 Elevated Metric Cards */}
        <div className="lp-ba-metrics">
          <div className="lp-metric-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
              <TrendingUp size={22} color="var(--isol-green-bright)" />
              <h4 style={{ fontSize: '18px', color: 'var(--text-pure)' }}>Gain Énergétique Immédiat</h4>
            </div>
            <p style={{ fontSize: '14.5px', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
              Élimination totale des déperditions par les murs extérieurs. Réduction jusqu&apos;à 40% sur la facture annuelle de gaz ou électricité.
            </p>
          </div>

          <div className="lp-metric-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
              <CheckCircle size={22} color="var(--isol-blue-light)" />
              <h4 style={{ fontSize: '18px', color: 'var(--text-pure)' }}>Revalorisation Immobilière</h4>
            </div>
            <p style={{ fontSize: '14.5px', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
              Transition spectaculaire vers les étiquettes DPE de classe A ou B. Augmentation de la valeur de revente de 15% à 25% dans le Sud-Alsace.
            </p>
          </div>

          <div className="lp-metric-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
              <ShieldCheck size={22} color="var(--isol-green-bright)" />
              <h4 style={{ fontSize: '18px', color: 'var(--text-pure)' }}>Garantie Décennale SMABTP</h4>
            </div>
            <p style={{ fontSize: '14.5px', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
              Couverture intégrale de 10 ans sur l&apos;adhérence des isolants, l&apos;étanchéité des enduits minéraux et l&apos;absence totale de fissuration.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
