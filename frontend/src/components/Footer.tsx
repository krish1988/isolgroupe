'use client';

import React from 'react';
import Image from 'next/image';
import { Phone, Mail, MapPin, Globe, ShieldCheck, ArrowRight } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

export default function Footer() {
  const { theme } = useTheme();

  return (
    <footer className="footer-prestige">
      <div className="container">
        {/* Executive Pre-Footer CTA Banner */}
        <div className="lp-prefooter-banner">
          <div style={{ position: 'relative', zIndex: 1, maxWidth: '640px' }}>
            <div className="contact-live-pill" style={{ marginBottom: '14px' }}>
              <span className="contact-live-dot" />
              <span>VISITE TECHNIQUE &amp; DEVIS 100% GRATUITS</span>
            </div>
            <h2 style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)', color: '#ffffff', fontFamily: 'var(--font-heading)', lineHeight: 1.15, marginBottom: '10px' }}>
              Un Projet d&apos;Isolation ou de Rénovation dans le Haut-Rhin ?
            </h2>
            <p style={{ fontSize: '15px', color: 'rgba(241,245,249,0.85)', lineHeight: 1.6 }}>
              Notre métreur se déplace gratuitement à Huningue, Saint-Louis, Mulhouse et en région frontalière de Bâle.
            </p>
          </div>

          <div style={{ position: 'relative', zIndex: 1, display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <a href="#estimation" className="lp-prefooter-white-btn">
              <span>Simuler mon Devis</span>
              <ArrowRight size={16} />
            </a>
            <a href="tel:0962316540" className="lp-btn-green">
              <Phone size={15} />
              <span>09 62 31 65 40</span>
            </a>
          </div>
        </div>

        <div className="footer-prestige-grid">
          {/* Column 1: Vector Brand Identity */}
          <div>
            <div style={{ marginBottom: '20px', maxWidth: '240px' }}>
              <Image
                src={theme === 'dark' ? '/logo-horizontal-dark.svg' : '/logo-horizontal.svg'}
                alt="ISOL GROUPE"
                width={240}
                height={54}
                style={{ width: '100%', height: 'auto', objectFit: 'contain' }}
              />
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.7, marginBottom: '18px' }}>
              <strong>ISOL GROUPE</strong> — Entreprise générale du bâtiment basée à Huningue (68330).
              Spécialistes de la rénovation intégrale, de l&apos;isolation extérieure (ITE), intérieure (ITI) et du gros œuvre dans le Haut-Rhin et la région bâloise.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--isol-green)', fontSize: '13px', fontFamily: 'var(--font-heading)', fontWeight: 700 }}>
              <ShieldCheck size={16} color="var(--isol-green-bright)" />
              <span>Garantie Décennale 10 Ans • Label RGE</span>
            </div>
          </div>

          {/* Column 2: Les Métiers */}
          <div>
            <h4 className="footer-luxury-title">Les 8 Métiers</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '14px' }}>
              <li><a href="#metiers" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Maçonnerie &amp; Gros Œuvre</a></li>
              <li><a href="#metiers" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Isolation Thermique ITE</a></li>
              <li><a href="#metiers" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Isolation Intérieure ITI</a></li>
              <li><a href="#metiers" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Ravalement de Façade</a></li>
              <li><a href="#metiers" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Peinture &amp; Boiseries</a></li>
              <li><a href="#metiers" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Rénovation Mur &amp; Sol</a></li>
              <li><a href="#metiers" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Électricité NF C 15-100</a></li>
              <li><a href="#metiers" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Plomberie &amp; Sanitaires</a></li>
            </ul>
          </div>

          {/* Column 3: Navigation */}
          <div>
            <h4 className="footer-luxury-title">Accès Rapide</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '14px' }}>
              <li><a href="#galerie" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Galerie de Réalisations</a></li>
              <li><a href="#showcase" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Avant / Après Travaux</a></li>
              <li><a href="#estimation" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Configurateur de Devis</a></li>
              <li><a href="#methode" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Notre Démarche en 4 Étapes</a></li>
              <li><a href="#avis" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Avis Clients Vérifiés</a></li>
              <li><a href="#faq" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Questions Fréquentes</a></li>
              <li><a href="#contact" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Nous Contacter</a></li>
              <li><a href="/admin" style={{ color: 'var(--isol-blue)', textDecoration: 'none', fontWeight: 700 }}>Espace Admin</a></li>
            </ul>
          </div>

          {/* Column 4: Atelier & Coordonnées Huningue */}
          <div>
            <h4 className="footer-luxury-title">Siège Social &amp; Atelier</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '14px', color: 'var(--text-secondary)' }}>
              <div style={{ display: 'flex', gap: '10px' }}>
                <MapPin size={18} color="var(--isol-blue-bright)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>1 rue du raisin<br />68330 Huningue (France)</span>
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <Phone size={18} color="var(--isol-green-bright)" style={{ flexShrink: 0 }} />
                <a href="tel:0962316540" style={{ color: 'var(--text-pure)', textDecoration: 'none', fontWeight: 700 }}>09 62 31 65 40</a>
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <Mail size={18} color="var(--isol-blue-bright)" style={{ flexShrink: 0 }} />
                <a href="mailto:contact@isolgroupe.fr" style={{ color: 'var(--isol-blue)', textDecoration: 'none' }}>contact@isolgroupe.fr</a>
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <Globe size={18} color="var(--isol-blue-bright)" style={{ flexShrink: 0 }} />
                <span>www.isolgroupe.fr</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div
          style={{
            borderTop: '1px solid rgba(13, 91, 189, 0.16)',
            paddingTop: '26px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px',
            fontSize: '13px',
            color: 'var(--text-muted)',
          }}
        >
          <div>
            © 2026 ISOL GROUPE — Tous droits réservés. Vos Projets, Notre Expertise.
          </div>
          <div style={{ color: 'var(--isol-blue)', fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '12.5px' }}>
            Huningue • Saint-Louis • Mulhouse • Bâle (CH)
          </div>
        </div>
      </div>
    </footer>
  );
}
