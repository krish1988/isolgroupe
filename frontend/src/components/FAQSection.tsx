'use client';

import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

export default function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: 'Comment se déroule une demande de devis chez ISOL Groupe ?',
      a: 'La démarche est 100% gratuite et sans engagement. Vous effectuez votre estimation en ligne ou par téléphone au 09 62 31 65 40. Un de nos techniciens se déplace ensuite sur place à Huningue ou dans le Haut-Rhin pour effectuer les métrés exacts et vous remettre un devis clair et chiffré sous 24 à 48 heures.'
    },
    {
      q: 'Quelles sont les aides financières pour l\'isolation extérieure (ITE) ?',
      a: 'Grâce à nos qualifications RGE, vos travaux d\'isolation thermique par l\'extérieur peuvent être subventionnés par MaPrimeRénov\' (jusqu\'à 75 €/m² selon vos revenus fiscaux), les primes CEE (Certificats d\'Économies d\'Énergie), le taux de TVA réduit à 5,5% et l\'Éco-Prêt à Taux Zéro.'
    },
    {
      q: 'Quels corps de métier prenez-vous en charge sans intermédiaire ?',
      a: 'ISOL Groupe réunit 7 corps d\'état majeurs : Maçonnerie, Isolation thermique & phonique, Ravalement & Façade, Peinture extérieure, Rénovation murs & sols, Électricité et Plomberie. Vous bénéficiez d\'un interlocuteur unique pour l\'ensemble de votre chantier.'
    },
    {
      q: 'Vos travaux sont-ils couverts par la Garantie Décennale ?',
      a: 'Oui, sans aucune exception. Tous nos chantiers de gros œuvre, maçonnerie, ravalement, isolation et installations pérennes sont couverts par une assurance décennale française en cours de validité. Une attestation officielle nominative est jointe à chaque contrat.'
    },
    {
      q: 'Intervenez-vous pour des clients suisses ou résidents frontaliers ?',
      a: 'Oui. Situés à Huningue aux Trois Frontières, nous intervenons très fréquemment pour des propriétaires frontaliers et des rénovations de résidences principales ou locatives dans le secteur bâlois et sud-alsacien.'
    }
  ];

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: '840px' }}>
        <div className="section-header">
          <div className="badge-tag">
            <HelpCircle size={14} />
            <span>RÉPONSES D&apos;EXPERTS</span>
          </div>
          <h2 className="section-title">
            Foire aux questions <span className="blue">fréquentes</span>
          </h2>
          <p className="section-subtitle">
            Vous avez une question sur les démarches, les subventions ou notre méthodologie ? 
            Voici les réponses directes à vos interrogations.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="card-clean"
                style={{
                  padding: '22px 26px',
                  cursor: 'pointer',
                  borderColor: isOpen ? 'var(--isol-blue)' : 'var(--border-light)',
                  boxShadow: isOpen ? 'var(--shadow-md)' : 'var(--shadow-xs)',
                  transition: 'all 0.25s ease'
                }}
                onClick={() => setOpenIdx(isOpen ? null : idx)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3 style={{ fontSize: '16.5px', color: 'var(--text-title)', fontWeight: 700 }}>
                    {faq.q}
                  </h3>
                  <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: isOpen ? 'var(--isol-blue-light)' : 'var(--bg-page-alt)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: isOpen ? 'var(--isol-blue)' : 'var(--text-muted)',
                    flexShrink: 0,
                    marginLeft: '14px'
                  }}>
                    {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </div>
                </div>

                {isOpen && (
                  <p style={{
                    marginTop: '14px',
                    paddingTop: '14px',
                    borderTop: '1px solid var(--border-light)',
                    color: 'var(--text-body)',
                    fontSize: '14.5px',
                    lineHeight: '1.7'
                  }}>
                    {faq.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
