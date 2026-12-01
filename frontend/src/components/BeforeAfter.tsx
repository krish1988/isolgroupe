'use client';

import React, { useState, useRef, useCallback } from 'react';
import Image from 'next/image';
import { ChevronsLeftRight, Sparkles, TrendingUp, ShieldCheck, CheckCircle } from 'lucide-react';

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
          <div className="editorial-tag">DÉMONSTRATION TECHNIQUE</div>
          <h2 className="editorial-title">
            La Transformation d&apos;une Demeure : <br />
            <span className="brand-gradient">Avant &amp; Après Travaux</span>
          </h2>
          <p className="editorial-desc">
            Glissez pour apprécier le saut esthétique et la performance d&apos;une isolation thermique extérieure (ITE). 
            ISOL GROUPE redonne son éclat originel à votre façade tout en éradiquant les passoires énergétiques.
          </p>
        </div>

        {/* Cinematic Before / After Showcase Slider */}
        <div
          ref={containerRef}
          className="ba-prestige-wrap"
          onMouseDown={() => setDragging(true)}
          onMouseUp={() => setDragging(false)}
          onMouseLeave={() => setDragging(false)}
          onMouseMove={(e) => dragging && handleMove(e.clientX)}
          onTouchStart={(e) => handleMove(e.touches[0].clientX)}
          onTouchMove={(e) => handleMove(e.touches[0].clientX)}
        >
          {/* BEFORE IMAGE (Background) */}
          <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            <Image
              src="/images/before_facade.jpg"
              alt="Maison avant rénovation et ravalement"
              fill
              className="ba-prestige-image"
              priority
            />
            <span className="ba-badge-luxury before">
              Avant : Façade altérée &amp; pertes de chaleur
            </span>
          </div>

          {/* AFTER IMAGE (Foreground Clipped) */}
          <div
            className="ba-prestige-clip"
            style={{ width: `${sliderPos}%` }}
          >
            <div style={{ position: 'relative', width: containerRef.current ? `${containerRef.current.clientWidth}px` : '1160px', height: '100%' }}>
              <Image
                src="/images/after_facade.jpg"
                alt="Maison après isolation extérieure et ravalement ISOL GROUPE"
                fill
                className="ba-prestige-image"
                priority
              />
            </div>
            <span className="ba-badge-luxury after">
              Après : ITE 140mm &amp; Ravalement ISOL GROUPE
            </span>
          </div>

          {/* Draggable Divider with Logo Color Gradient */}
          <div
            className="ba-prestige-divider"
            style={{ left: `${sliderPos}%` }}
          >
            <div className="ba-prestige-handle">
              <ChevronsLeftRight size={22} color="var(--isol-blue-bright)" />
            </div>
          </div>
        </div>

        {/* Metric Highlights in Logo Colors */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px',
          marginTop: '48px',
          maxWidth: '1160px',
          marginRight: 'auto',
          marginLeft: 'auto'
        }}>
          <div className="card-prestige" style={{ padding: '28px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
              <TrendingUp size={22} color="var(--isol-green-bright)" />
              <h4 style={{ fontSize: '18px', color: 'var(--text-pure)' }}>Gain Énergétique Immédiat</h4>
            </div>
            <p style={{ fontSize: '14.5px', color: 'var(--text-secondary)' }}>
              Élimination totale des déperditions par les murs extérieurs. Réduction jusqu&apos;à 40% sur la facture annuelle de gaz ou électricité.
            </p>
          </div>

          <div className="card-prestige" style={{ padding: '28px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
              <CheckCircle size={22} color="var(--isol-blue-light)" />
              <h4 style={{ fontSize: '18px', color: 'var(--text-pure)' }}>Revalorisation Immobilière</h4>
            </div>
            <p style={{ fontSize: '14.5px', color: 'var(--text-secondary)' }}>
              Transition spectaculaire vers les étiquettes DPE de classe A ou B. Augmentation de la valeur de revente de 15% à 25% dans le Sud-Alsace.
            </p>
          </div>

          <div className="card-prestige" style={{ padding: '28px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
              <ShieldCheck size={22} color="var(--isol-green-bright)" />
              <h4 style={{ fontSize: '18px', color: 'var(--text-pure)' }}>Garantie Décennale SMABTP</h4>
            </div>
            <p style={{ fontSize: '14.5px', color: 'var(--text-secondary)' }}>
              Couverture intégrale de 10 ans sur l&apos;adhérence des isolants, l&apos;étanchéité des enduits minéraux et l&apos;absence totale de fissuration.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
