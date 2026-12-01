'use client';

import React, { useState, useEffect } from 'react';
import { Phone, Calculator, ArrowUp } from 'lucide-react';

export default function FloatingBar() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="floating-speed-dial" aria-label="Actions rapides">
      {/* Call button in Eco Green */}
      <a
        href="tel:0962316540"
        style={{
          width: '52px',
          height: '52px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
          color: '#ffffff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 8px 24px rgba(22, 163, 74, 0.45)',
          textDecoration: 'none',
          transition: 'transform 0.2s ease',
          border: '1px solid rgba(255, 255, 255, 0.3)'
        }}
        title="Appeler ISOL Groupe : 09 62 31 65 40"
        aria-label="Appeler le 09 62 31 65 40"
      >
        <Phone size={22} />
      </a>

      {/* Devis button in Royal Blue */}
      <a
        href="#estimation"
        style={{
          width: '52px',
          height: '52px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #2575fc 0%, #0d5bbd 100%)',
          color: '#ffffff',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 8px 24px rgba(13, 91, 189, 0.45)',
          textDecoration: 'none',
          transition: 'transform 0.2s ease'
        }}
        title="Estimer un devis gratuit"
        aria-label="Calculateur de devis"
      >
        <Calculator size={22} />
      </a>

      {/* Scroll to Top */}
      {showTop && (
        <button
          onClick={scrollToTop}
          style={{
            width: '52px',
            height: '52px',
            borderRadius: '50%',
            background: 'var(--bg-surface)',
            color: 'var(--text-pure)',
            border: '1px solid var(--border-brand-hairline)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: 'var(--shadow-prestige)',
            cursor: 'pointer',
            transition: 'transform 0.2s ease'
          }}
          title="Haut de page"
          aria-label="Revenir en haut"
        >
          <ArrowUp size={20} />
        </button>
      )}
    </div>
  );
}
