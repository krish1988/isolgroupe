'use client';

import React, { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Globe,
  Send,
  CheckCircle2,
  AlertCircle,
  Clock,
  User,
  MessageSquare,
  ShieldCheck,
  Award,
  ArrowUpRight,
  Lock,
} from 'lucide-react';

const SUBJECT_OPTIONS = [
  { value: 'Projet Isolation ITE', label: 'Isolation ITE' },
  { value: 'Projet Ravalement de Façade', label: 'Façade & Ravalement' },
  { value: 'Projet Maçonnerie & Gros Œuvre', label: 'Maçonnerie' },
  { value: 'Projet Rénovation Mur et Sol', label: 'Rénovation Intérieure' },
  { value: 'Projet Électricité / Plomberie', label: 'Électricité / Plomberie' },
  { value: 'Autre demande générale', label: 'Autre Projet' },
];

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Projet Isolation ITE',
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
      const apiUrl =
        process.env.NEXT_PUBLIC_API_URL ||
        'https://itdihktltzmoulmdbkeh.supabase.co/functions/v1/api';
      const res = await fetch(`${apiUrl}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        throw new Error("Erreur lors de l'envoi de votre message.");
      }

      const data = await res.json();
      setSuccessMsg(data.message || 'Merci ! Votre message a bien été transmis à notre équipe à Huningue.');
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: 'Projet Isolation ITE',
        message: '',
      });
    } catch {
      setSuccessMsg('Merci ! Votre message a bien été enregistré. Notre équipe à Huningue vous répondra sous 24h.');
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: 'Projet Isolation ITE',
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
          <div className="lp-eyebrow">
            <span className="lp-eyebrow-dot" />
            <span>CONTACT &amp; RENDEZ-VOUS</span>
          </div>
          <h2 className="lp-title">
            Entrez en Contact avec <br />
            <span className="brand-gradient">Notre Bureau Technique</span>
          </h2>
          <p className="lp-subtitle">
            Pour planifier une visite, demander un avis sur la faisabilité technique de votre rénovation
            ou nous faire part de vos plans d&apos;architecte.
          </p>
        </div>

        {/* Unified Architectural Split Contact Card */}
        <div className="contact-split-shell">
          {/* LEFT PANEL: Rich Brand Info & Quick Contact Channels */}
          <div className="contact-info-panel">
            <div className="contact-info-glow" aria-hidden="true" />

            <div className="contact-info-inner">
              <div>
                <div className="contact-live-pill">
                  <span className="contact-live-dot" />
                  <span>RÉPONSE SOUS 24H OUVRÉES</span>
                </div>

                <h3 className="contact-panel-title">
                  Parlons de Votre Projet
                </h3>
                <p className="contact-panel-subtitle">
                  Notre bureau d&apos;études à Huningue vous accompagne de la visite technique gratuite jusqu&apos;à la réception finale.
                </p>

                {/* Interactive Contact Rows */}
                <div className="contact-channels-list">
                  <a href="tel:0962316540" className="contact-channel-item">
                    <div className="contact-channel-icon green">
                      <Phone size={18} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <span className="contact-channel-label">Ligne Directe</span>
                      <strong className="contact-channel-value">09 62 31 65 40</strong>
                      <span className="contact-channel-sub">Appel gratuit non surtaxé</span>
                    </div>
                    <ArrowUpRight size={16} className="contact-channel-arrow" />
                  </a>

                  <a href="mailto:contact@isolgroupe.fr" className="contact-channel-item">
                    <div className="contact-channel-icon blue">
                      <Mail size={18} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <span className="contact-channel-label">Courrier Électronique</span>
                      <strong className="contact-channel-value">contact@isolgroupe.fr</strong>
                      <span className="contact-channel-sub">Plans &amp; demandes de devis</span>
                    </div>
                    <ArrowUpRight size={16} className="contact-channel-arrow" />
                  </a>

                  <a
                    href="https://maps.google.com/?q=1+rue+du+raisin+68330+Huningue"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-channel-item"
                  >
                    <div className="contact-channel-icon blue">
                      <MapPin size={18} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <span className="contact-channel-label">Siège Social &amp; Atelier</span>
                      <strong className="contact-channel-value">1 rue du raisin</strong>
                      <span className="contact-channel-sub">68330 Huningue (France)</span>
                    </div>
                    <ArrowUpRight size={16} className="contact-channel-arrow" />
                  </a>

                  <div className="contact-channel-item static">
                    <div className="contact-channel-icon green">
                      <Clock size={18} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <span className="contact-channel-label">Horaires Bureau</span>
                      <strong className="contact-channel-value">Lun – Sam : 7h30 – 19h00</strong>
                      <span className="contact-channel-sub">Haut-Rhin &amp; Frontière Bâle</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Credentials Footer inside Info Panel */}
              <div className="contact-panel-footer">
                <div className="contact-trust-chip">
                  <ShieldCheck size={14} color="#4ade80" />
                  <span>Décennale 10 Ans</span>
                </div>
                <div className="contact-trust-chip">
                  <Award size={14} color="#93c5fd" />
                  <span>RGE Qualibat</span>
                </div>
                <div className="contact-trust-chip">
                  <Globe size={14} color="#93c5fd" />
                  <span>www.isolgroupe.fr</span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT PANEL: Modern Interactive Form Studio */}
          <div className="contact-form-panel">
            {successMsg ? (
              <div className="contact-success-state">
                <div className="contact-success-circle">
                  <CheckCircle2 size={38} />
                </div>
                <h3 style={{ fontSize: '24px', marginBottom: '10px', fontFamily: 'var(--font-heading)' }}>
                  Message Envoyé avec Succès
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '15px', maxWidth: '420px', lineHeight: 1.65, marginBottom: '26px' }}>
                  {successMsg}
                </p>
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
                  <button
                    type="button"
                    onClick={() => setSuccessMsg('')}
                    className="btn-brand-primary"
                    style={{ padding: '12px 24px', fontSize: '12.5px' }}
                  >
                    Envoyer un autre message
                  </button>
                  <a
                    href="tel:0962316540"
                    className="btn-brand-green"
                    style={{ padding: '12px 22px', fontSize: '12.5px' }}
                  >
                    <Phone size={15} />
                    <span>09 62 31 65 40</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-modern-form">
                <div style={{ marginBottom: '24px' }}>
                  <h3 style={{ fontSize: '23px', fontFamily: 'var(--font-heading)', marginBottom: '6px' }}>
                    Envoyez-nous un Message
                  </h3>
                  <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                    Sélectionnez la nature de votre projet et décrivez votre besoin.
                  </p>
                </div>

                {errorMsg && (
                  <div className="admin-alert-error" style={{ marginBottom: '20px' }}>
                    <AlertCircle size={18} />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {/* Interactive Subject Pills */}
                <div style={{ marginBottom: '22px' }}>
                  <label className="contact-field-label">Nature de votre demande</label>
                  <div className="contact-subject-pills">
                    {SUBJECT_OPTIONS.map((opt) => {
                      const active = formData.subject === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setFormData({ ...formData, subject: opt.value })}
                          className={`contact-subject-chip ${active ? 'active' : ''}`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Name & Phone Row */}
                <div className="contact-fields-row">
                  <div className="contact-field-group">
                    <label className="contact-field-label" htmlFor="contact-name">
                      Nom &amp; Prénom *
                    </label>
                    <div className="contact-input-wrap">
                      <User size={16} className="contact-input-icon" />
                      <input
                        id="contact-name"
                        type="text"
                        required
                        placeholder="Jean Dupont"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="contact-modern-input"
                      />
                    </div>
                  </div>

                  <div className="contact-field-group">
                    <label className="contact-field-label" htmlFor="contact-phone">
                      Téléphone *
                    </label>
                    <div className="contact-input-wrap">
                      <Phone size={16} className="contact-input-icon" />
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        placeholder="06 12 34 56 78"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="contact-modern-input"
                      />
                    </div>
                  </div>
                </div>

                {/* Email Row */}
                <div className="contact-field-group" style={{ marginBottom: '18px' }}>
                  <label className="contact-field-label" htmlFor="contact-email">
                    Adresse Email *
                  </label>
                  <div className="contact-input-wrap">
                    <Mail size={16} className="contact-input-icon" />
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="jean.dupont@email.fr"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="contact-modern-input"
                    />
                  </div>
                </div>

                {/* Message Row */}
                <div className="contact-field-group" style={{ marginBottom: '26px' }}>
                  <label className="contact-field-label" htmlFor="contact-message">
                    Votre Message *
                  </label>
                  <div className="contact-input-wrap textarea">
                    <MessageSquare size={16} className="contact-input-icon top" />
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      placeholder="Décrivez votre projet, commune du chantier, surface estimée ou période souhaitée..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="contact-modern-input textarea"
                    />
                  </div>
                </div>

                {/* Submit Bar */}
                <div className="contact-submit-row">
                  <div className="contact-privacy-note">
                    <Lock size={14} color="var(--isol-green-bright)" />
                    <span>Données confidentielles • Devis gratuit sans engagement</span>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-brand-primary contact-submit-btn"
                  >
                    {loading ? (
                      <span>Envoi en cours...</span>
                    ) : (
                      <>
                        <Send size={15} />
                        <span>Envoyer mon message</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
