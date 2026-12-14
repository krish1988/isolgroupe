'use client';

import React from 'react';
import Image from 'next/image';
import { Phone, Mail, MapPin, Globe, ShieldCheck } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

export default function Footer() {
  const { theme } = useTheme();

  return (
    <footer className="footer-prestige">
      <div className="container">
        <div className="footer-prestige-grid">
          {/* Column 1: Vector Brand Identity */}
          <div>
            <div style={{ marginBottom: '24px', maxWidth: '320px' }}>
              <Image
                src={theme === 'dark' ? '/logo-full-dark.svg' : '/logo-full.svg'}
                alt="ISOL GROUPE"
                width={320}
                height={260}
                style={{ width: '100%', height: 'auto', maxHeight: '150px', objectFit: 'contain' }}
              />
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: '1.7', marginBottom: '22px' }}>
              <strong>ISOL GROUPE</strong> — Entreprise générale du bâtiment basée à Huningue (68330). 
              Spécialistes de la rénovation intégrale, de l&apos;isolation extérieure ITE et du gros œuvre dans le Haut-Rhin et la région bâloise.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--isol-green-light)', fontSize: '13px', fontFamily: 'var(--font-serif-luxury)', letterSpacing: '1px' }}>
              <ShieldCheck size={16} color="var(--isol-green-bright)" />
              <span>Garantie Décennale 10 Ans • Label RGE</span>
            </div>
          </div>

          {/* Column 2: Les Métiers */}
          <div>
            <h4 className="footer-luxury-title">Les 7 Métiers</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '14px' }}>
              <li><a href="#metiers" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Maçonnerie &amp; Gros Œuvre</a></li>
              <li><a href="#metiers" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Isolation Thermique ITE</a></li>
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
              <li><a href="#contact" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Nous Contacter</a></li>
              <li><a href="/admin" style={{ color: 'var(--isol-blue-light)', textDecoration: 'none', fontWeight: 600 }}>Espace Admin</a></li>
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
                <a href="mailto:contact@isolgroupe.fr" style={{ color: 'var(--isol-blue-light)', textDecoration: 'none' }}>contact@isolgroupe.fr</a>
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <Globe size={18} color="var(--isol-blue-bright)" style={{ flexShrink: 0 }} />
                <span>www.isolgroupe.fr</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div style={{
          borderTop: '1px solid rgba(13, 91, 189, 0.18)',
          paddingTop: '28px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
          fontSize: '13px',
          color: 'var(--text-muted)'
        }}>
          <div>
            © 2026 ISOL GROUPE — Tous droits réservés. Vos Projets, Notre Expertise.
          </div>
          <div style={{ display: 'flex', gap: '20px' }}>
            <span style={{ color: 'var(--isol-blue-light)', fontFamily: 'var(--font-serif-luxury)', letterSpacing: '1px', fontSize: '12px' }}>
              Huningue • Saint-Louis • Mulhouse • Bâle (CH)
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
