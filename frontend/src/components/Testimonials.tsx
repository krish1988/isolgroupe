'use client';

import React from 'react';
import { Star, Quote, CheckCircle } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    {
      name: 'Marc & Nathalie K.',
      location: 'Huningue (68330)',
      project: 'Isolation thermique extérieure (ITE) + Ravalement',
      rating: 5,
      date: 'Septembre 2026',
      content:
        "Chantier exemplaire de A à Z. Notre maison des années 70 avait de gros problèmes d'isolation. L'équipe d'ISOL Groupe a posé 140mm d'isolant avec un crépi blanc et des encadrements impeccables. Nous avons baissé le chauffage dès les premiers froids !",
    },
    {
      name: 'Laurent B.',
      location: 'Saint-Louis (68300)',
      project: 'Rénovation totale salle de bain & Plomberie',
      rating: 5,
      date: 'Août 2026',
      content:
        "Création d'une douche à l'italienne carrelée avec robinetterie encastrée et réfection complète de la tuyauterie. Délais scrupuleusement respectés, chantier nettoyé tous les soirs. Un vrai travail d'artisan passionné.",
    },
    {
      name: 'Sophie M.',
      location: 'Mulhouse (68100)',
      project: 'Maçonnerie, ouverture IPN & Électricité',
      rating: 5,
      date: 'Juillet 2026',
      content:
        "Ouverture d'un grand mur porteur pour créer une cuisine ouverte sur le salon. Étude technique solide, pose de l'IPN parfaite et tableau électrique remis entièrement aux normes. Je recommande ISOL Groupe les yeux fermés.",
    },
  ];

  return (
    <section id="avis" className="section" style={{ background: 'var(--bg-section-alt)' }}>
      <div className="container">
        <div className="section-header-editorial">
          <div className="lp-eyebrow green">
            <Star size={13} fill="var(--isol-green-bright)" color="var(--isol-green-bright)" />
            <span>AVIS CLIENTS VÉRIFIÉS</span>
          </div>
          <h2 className="lp-title">
            Ce que disent nos clients dans le <span className="brand-gradient">Haut-Rhin</span>
          </h2>
          <p className="lp-subtitle">
            La réputation de notre entreprise repose sur la satisfaction de chaque propriétaire.
            Découvrez leurs retours d&apos;expérience vérifiés.
          </p>

          <div className="lp-rating-summary">
            <div style={{ display: 'flex', gap: '3px' }}>
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} size={15} fill="#f59e0b" color="#f59e0b" />
              ))}
            </div>
            <span>4.9 / 5 • Satisfaction Vérifiée Sud-Alsace &amp; Bâle</span>
          </div>
        </div>

        <div className="lp-testimonials-grid">
          {reviews.map((rev, idx) => (
            <article key={idx} className="lp-review-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <div style={{ display: 'flex', gap: '3px' }}>
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} size={15} fill="#f59e0b" color="#f59e0b" />
                  ))}
                </div>
                <Quote size={22} color="var(--isol-blue-border)" />
              </div>

              <p
                style={{
                  color: 'var(--text-primary)',
                  fontSize: '14.5px',
                  lineHeight: 1.72,
                  marginBottom: '22px',
                  flex: 1,
                  fontStyle: 'italic',
                }}
              >
                &ldquo;{rev.content}&rdquo;
              </p>

              <div
                style={{
                  borderTop: 'var(--border-hairline)',
                  paddingTop: '16px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-end',
                  gap: '10px',
                }}
              >
                <div>
                  <h4
                    style={{
                      fontSize: '15.5px',
                      color: 'var(--text-pure)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontFamily: 'var(--font-heading)',
                    }}
                  >
                    {rev.name}
                    <CheckCircle size={15} color="var(--isol-green-bright)" />
                  </h4>
                  <p style={{ fontSize: '12.5px', color: 'var(--isol-blue)', fontWeight: 700 }}>
                    {rev.location}
                  </p>
                  <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>
                    {rev.project}
                  </p>
                </div>
                <span style={{ fontSize: '11.5px', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                  {rev.date}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
