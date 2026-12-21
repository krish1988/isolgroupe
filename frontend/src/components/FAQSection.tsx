'use client';

import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, Phone, ArrowRight } from 'lucide-react';

export default function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: 'Comment se déroule une demande de devis chez ISOL Groupe ?',
      a: 'La démarche est 100% gratuite et sans engagement. Vous effectuez votre estimation en ligne ou par téléphone au 09 62 31 65 40. Un de nos techniciens se déplace ensuite sur place à Huningue ou dans le Haut-Rhin pour effectuer les métrés exacts et vous remettre un devis clair et chiffré sous 24 à 48 heures.',
    },
    {
      q: "Quelles sont les aides financières pour l'isolation extérieure (ITE) ?",
      a: "Grâce à nos qualifications RGE, vos travaux d'isolation thermique par l'extérieur peuvent être subventionnés par MaPrimeRénov' (jusqu'à 75 €/m² selon vos revenus fiscaux), les primes CEE (Certificats d'Économies d'Énergie), le taux de TVA réduit à 5,5% et l'Éco-Prêt à Taux Zéro.",
    },
    {
      q: 'Quels corps de métier prenez-vous en charge sans intermédiaire ?',
      a: "ISOL Groupe réunit 8 corps d'état majeurs : Maçonnerie, Isolation extérieure (ITE), Isolation intérieure (ITI), Ravalement & Façade, Peinture extérieure, Rénovation murs & sols, Électricité et Plomberie. Vous bénéficiez d'un interlocuteur unique pour l'ensemble de votre chantier.",
    },
    {
      q: 'Vos travaux sont-ils couverts par la Garantie Décennale ?',
      a: 'Oui, sans aucune exception. Tous nos chantiers de gros œuvre, maçonnerie, ravalement, isolation et installations pérennes sont couverts par une assurance décennale française en cours de validité. Une attestation officielle nominative est jointe à chaque contrat.',
    },
    {
      q: 'Intervenez-vous pour des clients suisses ou résidents frontaliers ?',
      a: 'Oui. Situés à Huningue aux Trois Frontières, nous intervenons très fréquemment pour des propriétaires frontaliers et des rénovations de résidences principales ou locatives dans le secteur bâlois et sud-alsacien.',
    },
  ];

  return (
    <section id="faq" className="section">
      <div className="container">
        <div className="lp-faq-layout">
          {/* Left Sticky Expert Card */}
          <aside className="lp-faq-aside">
            <div className="contact-live-pill" style={{ marginBottom: '16px' }}>
              <HelpCircle size={13} />
              <span>RÉPONSES D&apos;EXPERTS</span>
            </div>

            <h2 style={{ fontSize: '30px', color: '#ffffff', fontFamily: 'var(--font-heading)', lineHeight: 1.15, marginBottom: '12px' }}>
              Questions Fréquentes sur Vos Travaux
            </h2>

            <p style={{ fontSize: '14.5px', color: 'rgba(241,245,249,0.82)', lineHeight: 1.65, marginBottom: '26px' }}>
              Subventions MaPrimeRénov&apos;, délais, garantie décennale SMABTP ou intervention frontalière :
              notre bureau technique répond en toute transparence.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <a href="tel:0962316540" className="lp-btn-green" style={{ width: '100%' }}>
                <Phone size={15} />
                <span>09 62 31 65 40</span>
              </a>
              <a href="#contact" className="lp-prefooter-white-btn" style={{ width: '100%', justifyContent: 'center' }}>
                <span>Poser une question</span>
                <ArrowRight size={15} />
              </a>
            </div>
          </aside>

          {/* Right Interactive Accordion */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {faqs.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={idx}
                  className={`lp-faq-item ${isOpen ? 'open' : ''}`}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '14px' }}>
                    <h3 style={{ fontSize: '16.5px', color: 'var(--text-pure)', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>
                      {faq.q}
                    </h3>
                    <div
                      style={{
                        width: '34px',
                        height: '34px',
                        borderRadius: '50%',
                        background: isOpen ? 'var(--isol-blue)' : 'var(--bg-surface-elevated)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: isOpen ? '#ffffff' : 'var(--text-muted)',
                        flexShrink: 0,
                        transition: 'all 0.2s ease',
                      }}
                    >
                      {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </div>
                  </div>

                  {isOpen && (
                    <p
                      style={{
                        marginTop: '14px',
                        paddingTop: '14px',
                        borderTop: 'var(--border-hairline)',
                        color: 'var(--text-secondary)',
                        fontSize: '14.5px',
                        lineHeight: 1.72,
                      }}
                    >
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
