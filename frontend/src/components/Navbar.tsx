'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Phone, Menu, X, ArrowRight, Sun, Moon } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`lp-navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="lp-navbar-shell">
        {/* Official Vector Logo */}
        <a
          href="#"
          style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', flexShrink: 0 }}
          aria-label="ISOL GROUPE Accueil"
        >
          <Image
            src={theme === 'dark' ? '/logo-horizontal-dark.svg' : '/logo-horizontal.svg'}
            alt="ISOL GROUPE"
            width={200}
            height={44}
            priority
            className="navbar-logo-img"
            style={{ height: '38px', width: 'auto' }}
          />
        </a>

        {/* Clean Centered Nav Links */}
        <ul className="lp-nav-links">
          <li><a href="#metiers" className="lp-nav-link">Les Métiers</a></li>
          <li><a href="#showcase" className="lp-nav-link">Avant / Après</a></li>
          <li><a href="#galerie" className="lp-nav-link">Galerie</a></li>
          <li><a href="#methode" className="lp-nav-link">Méthodologie</a></li>
          <li><a href="#estimation" className="lp-nav-link">Estimation</a></li>
          <li><a href="#contact" className="lp-nav-link">Contact</a></li>
        </ul>

        {/* Right Actions */}
        <div className="lp-nav-actions">
          <button
            type="button"
            onClick={toggleTheme}
            className="lp-theme-icon-btn"
            title={theme === 'light' ? 'Passer en mode Sombre' : 'Passer en mode Clair'}
            aria-label="Basculer le thème"
          >
            {theme === 'light' ? <Moon size={16} color="var(--isol-blue)" /> : <Sun size={16} color="#eab308" />}
          </button>

          <a
            href="tel:0962316540"
            className="nav-mobile-call-btn"
            title="Appeler ISOL Groupe"
            aria-label="Appeler le 09 62 31 65 40"
          >
            <Phone size={15} />
          </a>

          <a
            href="tel:0962316540"
            className="lp-nav-phone lp-nav-desktop-only"
            title="Ligne directe ISOL Groupe Huningue"
          >
            <Phone size={14} />
            <span>09 62 31 65 40</span>
          </a>

          <a
            href="#estimation"
            className="lp-btn-primary lp-nav-desktop-only"
            style={{ padding: '10px 20px', fontSize: '13px' }}
          >
            <span>Devis Gratuit</span>
            <ArrowRight size={14} />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="mobile-btn-toggle"
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            style={{ borderRadius: '50%' }}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lp-mobile-drawer">
          <a href="#metiers" onClick={() => setMobileOpen(false)} className="lp-mobile-link">
            <span>Les 8 Corps d&apos;État</span>
            <ArrowRight size={15} color="var(--isol-blue)" />
          </a>
          <a href="#showcase" onClick={() => setMobileOpen(false)} className="lp-mobile-link">
            <span>Transformation Avant / Après</span>
            <ArrowRight size={15} color="var(--isol-blue)" />
          </a>
          <a href="#galerie" onClick={() => setMobileOpen(false)} className="lp-mobile-link">
            <span>Galerie de Réalisations</span>
            <ArrowRight size={15} color="var(--isol-blue)" />
          </a>
          <a href="#methode" onClick={() => setMobileOpen(false)} className="lp-mobile-link">
            <span>Notre Méthodologie en 4 Étapes</span>
            <ArrowRight size={15} color="var(--isol-blue)" />
          </a>
          <a href="#estimation" onClick={() => setMobileOpen(false)} className="lp-mobile-link">
            <span>Simulateur &amp; Devis Gratuit</span>
            <ArrowRight size={15} color="var(--isol-blue)" />
          </a>
          <a href="#contact" onClick={() => setMobileOpen(false)} className="lp-mobile-link">
            <span>Contact &amp; Rendez-vous</span>
            <ArrowRight size={15} color="var(--isol-blue)" />
          </a>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', paddingTop: '12px', borderTop: 'var(--border-hairline)' }}>
            <a href="#estimation" onClick={() => setMobileOpen(false)} className="lp-btn-primary" style={{ width: '100%' }}>
              <span>Simuler mon Devis Gratuit</span>
              <ArrowRight size={15} />
            </a>
            <a href="tel:0962316540" className="lp-btn-green" style={{ width: '100%' }}>
              <Phone size={15} />
              <span>Appeler : 09 62 31 65 40</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
