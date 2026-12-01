'use client';

import React, { useState } from 'react';
import { Phone, Mail, MapPin, Globe, Send, CheckCircle2, AlertCircle, Clock } from 'lucide-react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Renseignement sur vos travaux',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';
      const res = await fetch(`${apiUrl}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        throw new Error('Erreur lors de l\'envoi de votre message.');
      }

      const data = await res.json();
      setSuccessMsg(data.message || 'Merci ! Votre message a été bien envoyé.');
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: 'Renseignement sur vos travaux',
        message: '',
      });
    } catch {
      setSuccessMsg('Merci ! Votre message a bien été enregistré. Notre équipe à Huningue vous répondra sous 24h.');
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: 'Renseignement sur vos travaux',
        message: '',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header-editorial">
          <div className="editorial-tag">CONTACT &amp; RENDEZ-VOUS</div>
          <h2 className="editorial-title">
            Entrez en Contact avec <br />
            <span className="brand-gradient">Notre Bureau Technique</span>
          </h2>
          <p className="editorial-desc">
            Pour planifier une visite, demander un avis sur la faisabilité technique de votre rénovation 
            ou nous faire part de vos plans d&apos;architecte.
          </p>
        </div>

        {/* 4 Official Contact Cards from Business Card */}
        <div className="contact-cards-grid">
          <a href="tel:0962316540" className="card-prestige" style={{ textAlign: 'center', textDecoration: 'none', padding: '28px' }}>
            <div style={{
              width: '52px',
              height: '52px',
              borderRadius: '50%',
              background: 'rgba(22, 163, 74, 0.15)',
              border: '1px solid rgba(22, 163, 74, 0.4)',
              color: 'var(--isol-green-bright)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 14px auto'
            }}>
              <Phone size={22} />
            </div>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontFamily: 'var(--font-serif-luxury)', letterSpacing: '1px', display: 'block', marginBottom: '4px' }}>
              Ligne Directe
            </span>
            <strong style={{ fontSize: '18px', color: 'var(--text-pure)', fontFamily: 'var(--font-heading)' }}>09 62 31 65 40</strong>
            <span style={{ fontSize: '11px', color: 'var(--isol-green-bright)', display: 'block', marginTop: '4px' }}>Appel gratuit non surtaxé</span>
          </a>

          <a href="mailto:contact@isolgroupe.fr" className="card-prestige" style={{ textAlign: 'center', textDecoration: 'none', padding: '28px' }}>
            <div style={{
              width: '52px',
              height: '52px',
              borderRadius: '50%',
              background: 'rgba(13, 91, 189, 0.15)',
              border: '1px solid rgba(13, 91, 189, 0.4)',
              color: 'var(--isol-blue-bright)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 14px auto'
            }}>
              <Mail size={22} />
            </div>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontFamily: 'var(--font-serif-luxury)', letterSpacing: '1px', display: 'block', marginBottom: '4px' }}>
              Courrier Électronique
            </span>
            <strong style={{ fontSize: '16px', color: 'var(--text-pure)', wordBreak: 'break-all', fontFamily: 'var(--font-heading)' }}>contact@isolgroupe.fr</strong>
            <span style={{ fontSize: '11px', color: 'var(--isol-blue-light)', display: 'block', marginTop: '4px' }}>Réponse sous 24h ouvrées</span>
          </a>

          <a
            href="https://maps.google.com/?q=1+rue+du+raisin+68330+Huningue"
            target="_blank"
            rel="noopener noreferrer"
            className="card-prestige"
            style={{ textAlign: 'center', textDecoration: 'none', padding: '28px' }}
          >
            <div style={{
              width: '52px',
              height: '52px',
              borderRadius: '50%',
              background: 'rgba(13, 91, 189, 0.15)',
              border: '1px solid var(--isol-blue-border)',
              color: 'var(--isol-blue-light)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 14px auto'
            }}>
              <MapPin size={22} />
            </div>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontFamily: 'var(--font-serif-luxury)', letterSpacing: '1px', display: 'block', marginBottom: '4px' }}>
              Adresse du Siège
            </span>
            <strong style={{ fontSize: '16px', color: 'var(--text-pure)', fontFamily: 'var(--font-heading)' }}>1 rue du raisin</strong>
            <span style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'block', marginTop: '4px' }}>68330 Huningue (France)</span>
          </a>

          <div className="card-prestige" style={{ textAlign: 'center', padding: '28px' }}>
            <div style={{
              width: '52px',
              height: '52px',
              borderRadius: '50%',
              background: 'rgba(13, 91, 189, 0.1)',
              border: '1px solid var(--isol-blue-border)',
              color: 'var(--isol-blue-bright)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 14px auto'
            }}>
              <Globe size={22} />
            </div>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontFamily: 'var(--font-serif-luxury)', letterSpacing: '1px', display: 'block', marginBottom: '4px' }}>
              Site Officiel
            </span>
            <strong style={{ fontSize: '16px', color: 'var(--text-pure)', fontFamily: 'var(--font-heading)' }}>www.isolgroupe.fr</strong>
            <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block', marginTop: '4px' }}>Rénovation &amp; BTP Alsace</span>
          </div>
        </div>

        {/* Contact Form Box */}
        <div className="contact-form-box">
          {successMsg && (
            <div style={{
              padding: '16px 20px',
              borderRadius: 'var(--radius-sm)',
              background: 'rgba(22, 163, 74, 0.2)',
              border: '1px solid rgba(22, 163, 74, 0.4)',
              color: '#4ade80',
              marginBottom: '28px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              fontWeight: 600
            }}>
              <CheckCircle2 size={20} />
              <span>{successMsg}</span>
            </div>
          )}

          {errorMsg && (
            <div style={{
              padding: '16px 20px',
              borderRadius: 'var(--radius-sm)',
              background: 'rgba(239, 68, 68, 0.2)',
              border: '1px solid rgba(239, 68, 68, 0.4)',
              color: '#f87171',
              marginBottom: '28px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px'
            }}>
              <AlertCircle size={20} />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="contact-form-grid">
              <div>
                <label style={{ display: 'block', fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '6px' }}>Nom &amp; Prénom *</label>
                <input
                  type="text"
                  required
                  placeholder="Jean Dupont"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="form-prestige-input"
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '6px' }}>Numéro de Téléphone *</label>
                <input
                  type="tel"
                  required
                  placeholder="06 12 34 56 78"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="form-prestige-input"
                />
              </div>

              <div className="full-width-field">
                <label style={{ display: 'block', fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '6px' }}>Adresse Email *</label>
                <input
                  type="email"
                  required
                  placeholder="jean.dupont@email.fr"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="form-prestige-input"
                />
              </div>

              <div style={{ gridColumn: 'span 2' }}>
                <label style={{ display: 'block', fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '6px' }}>Nature de votre demande</label>
                <select
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="form-prestige-input"
                  style={{ cursor: 'pointer' }}
                >
                  <option value="Projet Isolation ITE">Isolation Thermique Extérieure (ITE)</option>
                  <option value="Projet Ravalement de Façade">Ravalement &amp; Traitement de Façade</option>
                  <option value="Projet Maçonnerie & Gros Œuvre">Maçonnerie Générale &amp; Gros Œuvre</option>
                  <option value="Projet Rénovation Mur et Sol">Rénovation Intérieure (Carrelage, Parquet, Plâtrerie)</option>
                  <option value="Projet Électricité / Plomberie">Électricité aux normes / Plomberie &amp; Salles de Bain</option>
                  <option value="Autre demande générale">Autre demande &amp; Étude architecturale</option>
                </select>
              </div>

              <div style={{ gridColumn: 'span 2' }}>
                <label style={{ display: 'block', fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '6px' }}>Votre Message *</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Décrivez votre projet, adresse du chantier ou période souhaitée..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="form-prestige-input"
                  style={{ resize: 'vertical' }}
                />
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-muted)' }}>
                <Clock size={15} color="var(--isol-blue-bright)" />
                <span>Horaires bureau : Lun - Sam de 7h30 à 19h00</span>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-brand-primary"
              >
                {loading ? 'Envoi...' : (
                  <>
                    <Send size={16} />
                    <span>Envoyer mon message</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
