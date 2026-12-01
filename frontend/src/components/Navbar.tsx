'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Phone, Mail, MapPin, Menu, X, ArrowRight, Sun, Moon } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header className={`navbar-prestige ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-inner">
          {/* Official Vector Logo */}
          <a href="#" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }} aria-label="ISOL GROUPE Accueil">
            <Image
              src={theme === 'dark' ? '/logo-horizontal-dark.svg' : '/logo-horizontal.svg'}
              alt="ISOL GROUPE"
              width={240}
              height={52}
              priority
              className="navbar-logo-img"
            />
          </a>

          {/* Luxury Editorial Nav Links */}
          <ul className="nav-links-luxury">
            <li><a href="#metiers" className="nav-link-item">Les Métiers</a></li>
            <li><a href="#showcase" className="nav-link-item">Avant / Après</a></li>
            <li><a href="#estimation" className="nav-link-item">Estimation</a></li>
            <li><a href="#methode" className="nav-link-item">Méthodologie</a></li>
            <li><a href="#secteur" className="nav-link-item">Haut-Rhin &amp; Bâle</a></li>
            <li><a href="#contact" className="nav-link-item">Contact</a></li>
          </ul>

          {/* Action buttons + Theme Switcher */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="theme-toggle-btn"
              title={theme === 'light' ? 'Passer en mode Sombre' : 'Passer en mode Clair'}
              aria-label="Basculer le thème"
            >
              {theme === 'light' ? (
                <>
                  <Moon size={15} color="var(--isol-blue)" />
                  <span className="theme-toggle-text">Sombre</span>
                </>
              ) : (
                <>
                  <Sun size={15} color="#eab308" />
                  <span className="theme-toggle-text">Clair</span>
                </>
              )}
            </button>

            {/* Mobile Direct Call Icon Button */}
            <a
              href="tel:0962316540"
              className="nav-mobile-call-btn"
              title="Appeler ISOL Groupe"
              aria-label="Appeler le 09 62 31 65 40"
            >
              <Phone size={15} />
            </a>

            {/* Desktop Phone Pill */}
            <a
              href="tel:0962316540"
              className="nav-phone-pill nav-desktop-only"
              title="Ligne directe ISOL Groupe Huningue"
            >
              <Phone size={14} color="var(--isol-green)" />
              <span>09 62 31 65 40</span>
            </a>

            {/* Desktop CTA Button */}
            <a
              href="#estimation"
              className="btn-brand-primary nav-desktop-only"
              style={{ padding: '10px 18px', fontSize: '12px' }}
            >
              <span>Étude Gratuite</span>
              <ArrowRight size={14} />
            </a>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="mobile-btn-toggle"
              aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Luxury Drawer */}
        {mobileOpen && (
          <div className="mobile-drawer-prestige">
            <nav style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <a href="#metiers" onClick={() => setMobileOpen(false)} className="mobile-nav-item">
                <span>Les 7 Corps d&apos;État</span>
                <ArrowRight size={14} color="var(--isol-blue-light)" />
              </a>
              <a href="#showcase" onClick={() => setMobileOpen(false)} className="mobile-nav-item">
                <span>Transformation Avant / Après</span>
                <ArrowRight size={14} color="var(--isol-blue-light)" />
              </a>
              <a href="#estimation" onClick={() => setMobileOpen(false)} className="mobile-nav-item">
                <span>Simulateur &amp; Devis Immédiat</span>
                <ArrowRight size={14} color="var(--isol-blue-light)" />
              </a>
              <a href="#methode" onClick={() => setMobileOpen(false)} className="mobile-nav-item">
                <span>Notre Méthodologie en 4 Étapes</span>
                <ArrowRight size={14} color="var(--isol-blue-light)" />
              </a>
              <a href="#secteur" onClick={() => setMobileOpen(false)} className="mobile-nav-item">
                <span>Secteur Huningue &amp; Frontière Bâle</span>
                <ArrowRight size={14} color="var(--isol-blue-light)" />
              </a>
              <a href="#contact" onClick={() => setMobileOpen(false)} className="mobile-nav-item">
                <span>Atelier &amp; Coordonnées</span>
                <ArrowRight size={14} color="var(--isol-blue-light)" />
              </a>
            </nav>

            <div style={{ paddingTop: '20px', borderTop: '1px solid var(--border-hairline)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <a href="#estimation" onClick={() => setMobileOpen(false)} className="btn-brand-primary" style={{ width: '100%', justifyContent: 'center', padding: '14px' }}>
                <span>Demander une Étude Gratuite</span>
                <ArrowRight size={15} />
              </a>

              <a href="tel:0962316540" className="btn-brand-green" style={{ width: '100%', justifyContent: 'center', padding: '14px' }}>
                <Phone size={16} />
                <span>Appeler : 09 62 31 65 40</span>
              </a>

              <div style={{ textAlign: 'center', fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                1 rue du raisin, 68330 Huningue • contact@isolgroupe.fr
              </div>
            </div>
          </div>
        )}
      </header>

      <style jsx>{`
        @media (max-width: 1180px) {
          .nav-links-luxury {
            display: none !important;
          }
          .mobile-btn-toggle {
            display: flex !important;
          }
        }
        @media (max-width: 860px) {
          .nav-desktop-only {
            display: none !important;
          }
          .nav-mobile-call-btn {
            display: flex !important;
          }
        }
        @media (max-width: 480px) {
          .theme-toggle-text {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
}
