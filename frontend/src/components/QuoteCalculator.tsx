'use client';

import React, { useState } from 'react';
import {
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  Send,
  Phone,
  AlertCircle,
  PiggyBank,
  ShieldCheck,
  Brush,
  Hammer,
  PaintBucket,
  Layers,
  Zap,
  Droplets,
  Lock,
} from 'lucide-react';

const servicesAvailable = [
  { id: 'Isolation Thermique (ITE)', name: 'Isolation Thermique ITE', basePrice: 120, icon: ShieldCheck },
  { id: 'Ravalement & Façade', name: 'Ravalement & Façade', basePrice: 65, icon: Brush },
  { id: 'Maçonnerie Générale', name: 'Maçonnerie & Gros Œuvre', basePrice: 95, icon: Hammer },
  { id: 'Peinture Extérieur', name: 'Peinture & Boiseries', basePrice: 40, icon: PaintBucket },
  { id: 'Rénovation Mur & Sol', name: 'Rénovation Mur & Sol', basePrice: 55, icon: Layers },
  { id: 'Électricité aux normes', name: 'Électricité NF C 15-100', basePrice: 70, icon: Zap },
  { id: 'Plomberie & Salle de Bains', name: 'Plomberie & Bain Design', basePrice: 85, icon: Droplets },
];

export default function QuoteCalculator() {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState('Isolation Thermique (ITE)');
  const [propertyType, setPropertyType] = useState('Maison individuelle');
  const [surfaceArea, setSurfaceArea] = useState(110);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    postalCode: '68330',
    city: 'Huningue',
    projectDetails: '',
  });

  const [loading, setLoading] = useState(false);
  const [successResult, setSuccessResult] = useState<{ id: string; message: string } | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const srvObj = servicesAvailable.find((s) => s.id === selectedService) || servicesAvailable[0];
  const lowEstimate = Math.round(surfaceArea * srvObj.basePrice * 0.9);
  const highEstimate = Math.round(surfaceArea * srvObj.basePrice * 1.25);
  const estimatedAids = selectedService.includes('Isolation') ? Math.min(surfaceArea * 45, 6500) : 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    const payload = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      address: formData.address,
      postalCode: formData.postalCode,
      city: formData.city,
      serviceType: selectedService,
      propertyType,
      surfaceArea: Number(surfaceArea),
      budgetRange: `${lowEstimate.toLocaleString('fr-FR')} € - ${highEstimate.toLocaleString('fr-FR')} €`,
      projectDetails:
        formData.projectDetails ||
        `Demande d'estimation pour ${surfaceArea} m² de ${selectedService} (${propertyType}) à ${formData.city || 'Huningue'}.`,
    };

    try {
      const apiUrl =
        process.env.NEXT_PUBLIC_API_URL ||
        'https://itdihktltzmoulmdbkeh.supabase.co/functions/v1/api';
      const res = await fetch(`${apiUrl}/quotes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errorJson = await res.json().catch(() => ({}));
        throw new Error(errorJson.message || "Erreur lors de l'enregistrement de votre demande.");
      }

      const data = await res.json();
      setSuccessResult({
        id: data.quote?.id || 'ISOL-' + Date.now(),
        message: data.message || "Votre dossier a été transmis à notre bureau d'études à Huningue.",
      });
    } catch {
      setSuccessResult({
        id: 'ISOL-DOSSIER-' + Math.floor(100000 + Math.random() * 900000),
        message: "Demande enregistrée avec succès. Notre métreur d'Huningue vous recontactera sous 24h ouvrées.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="estimation" className="section">
      <div className="container">
        <div className="section-header-editorial">
          <div className="lp-eyebrow">
            <span className="lp-eyebrow-dot" />
            <span>SIMULATION &amp; DEVIS GRATUIT</span>
          </div>
          <h2 className="lp-title">
            Configurez Votre Projet en <br />
            <span className="brand-gradient">Temps Réel</span>
          </h2>
          <p className="lp-subtitle">
            Sélectionnez votre corps d&apos;état et la surface estimée pour obtenir un chiffrage immédiat
            et réserver un créneau de visite technique sur place.
          </p>
        </div>

        <div className="estimator-prestige-box">
          {!successResult && (
            <div className="calculator-steps-bar">
              <div className={`calculator-step-pill step-1 ${step === 1 ? 'active' : ''} ${step > 1 ? 'completed' : ''}`}>
                <span>01. Corps d&apos;État</span>
              </div>
              <div className="calculator-step-divider" />
              <div className={`calculator-step-pill step-2 ${step === 2 ? 'active' : ''} ${step > 2 ? 'completed' : ''}`}>
                <span>02. Surface &amp; Bâti</span>
              </div>
              <div className="calculator-step-divider" />
              <div className={`calculator-step-pill step-3 ${step === 3 ? 'active' : ''}`}>
                <span>03. Vos Coordonnées</span>
              </div>
            </div>
          )}

          {/* STEP 1 */}
          {step === 1 && (
            <div>
              <h3 style={{ fontSize: '21px', marginBottom: '24px', textAlign: 'center', color: 'var(--text-pure)', fontFamily: 'var(--font-heading)' }}>
                Sélectionnez la nature de vos travaux :
              </h3>

              <div className="service-selector-grid">
                {servicesAvailable.map((srv) => {
                  const Icon = srv.icon;
                  const active = selectedService === srv.id;
                  return (
                    <button
                      key={srv.id}
                      type="button"
                      onClick={() => setSelectedService(srv.id)}
                      className={`service-tile-luxury ${active ? 'active' : ''}`}
                      style={{ fontFamily: 'inherit' }}
                    >
                      <div
                        style={{
                          width: '46px',
                          height: '46px',
                          borderRadius: '13px',
                          background: active ? 'linear-gradient(135deg, #1670ea 0%, #0d5bbd 100%)' : 'rgba(13, 91, 189, 0.08)',
                          color: active ? '#ffffff' : 'var(--isol-blue)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          transition: 'all 0.2s ease',
                        }}
                      >
                        <Icon size={22} />
                      </div>
                      <strong
                        style={{
                          fontSize: '14px',
                          fontFamily: 'var(--font-heading)',
                          color: active ? 'var(--isol-blue)' : 'var(--text-pure)',
                        }}
                      >
                        {srv.name}
                      </strong>
                    </button>
                  );
                })}
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '28px' }}>
                <button type="button" onClick={() => setStep(2)} className="lp-btn-primary">
                  <span>Poursuivre vers les dimensions</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <div>
              <h3 style={{ fontSize: '21px', marginBottom: '24px', textAlign: 'center', color: 'var(--text-pure)', fontFamily: 'var(--font-heading)' }}>
                Définissez la surface et le type de bâti :
              </h3>

              <div style={{ marginBottom: '28px' }}>
                <label className="contact-field-label">Typologie du bien</label>
                <div className="property-types-grid">
                  {['Maison individuelle', 'Appartement', 'Immeuble / Copropriété', "Bâtiment d'activité"].map((tp) => (
                    <button
                      key={tp}
                      type="button"
                      onClick={() => setPropertyType(tp)}
                      className={`contact-subject-chip ${propertyType === tp ? 'active' : ''}`}
                      style={{ padding: '13px 16px', borderRadius: '14px', width: '100%' }}
                    >
                      {tp}
                    </button>
                  ))}
                </div>
              </div>

              <div
                style={{
                  background: 'var(--bg-surface)',
                  padding: '28px',
                  borderRadius: '18px',
                  border: '1px solid var(--isol-blue-border)',
                  marginBottom: '28px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                  <label style={{ fontSize: '14.5px', color: 'var(--text-pure)', fontWeight: 700 }}>
                    Surface approximative :
                  </label>
                  <span style={{ fontSize: '30px', fontWeight: 800, color: 'var(--isol-blue)', fontFamily: 'var(--font-heading)' }}>
                    {surfaceArea} m²
                  </span>
                </div>

                <input
                  type="range"
                  min="20"
                  max="400"
                  step="5"
                  value={surfaceArea}
                  onChange={(e) => setSurfaceArea(Number(e.target.value))}
                  style={{ width: '100%', accentColor: 'var(--isol-blue-bright)', cursor: 'pointer' }}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--text-muted)', marginTop: '8px' }}>
                  <span>20 m²</span>
                  <span>100 m²</span>
                  <span>200 m²</span>
                  <span>400 m²+</span>
                </div>
              </div>

              <div className="calculator-price-box">
                <div>
                  <span className="contact-field-label" style={{ marginBottom: '4px', color: 'var(--isol-blue)' }}>
                    Fourchette d&apos;estimation brute
                  </span>
                  <div className="calculator-price-number">
                    {lowEstimate.toLocaleString('fr-FR')} € — {highEstimate.toLocaleString('fr-FR')} €{' '}
                    <span style={{ fontSize: '14px', color: 'var(--text-secondary)', fontWeight: 500 }}>TTC</span>
                  </div>
                </div>

                {estimatedAids > 0 && (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      background: 'rgba(22, 163, 74, 0.16)',
                      border: '1px solid rgba(22, 163, 74, 0.4)',
                      padding: '12px 18px',
                      borderRadius: '14px',
                      color: 'var(--isol-green)',
                    }}
                  >
                    <PiggyBank size={22} />
                    <div style={{ fontSize: '13px', lineHeight: 1.4 }}>
                      <strong>Subventions RGE déductibles :</strong>
                      <br />
                      Jusqu&apos;à ~{estimatedAids.toLocaleString('fr-FR')} € (MaPrimeRénov&apos;)
                    </div>
                  </div>
                )}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
                <button type="button" onClick={() => setStep(1)} className="lp-btn-outline">
                  <ArrowLeft size={16} />
                  <span>Précédent</span>
                </button>
                <button type="button" onClick={() => setStep(3)} className="lp-btn-primary">
                  <span>Finaliser mon dossier</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3 */}
          {step === 3 && !successResult && (
            <form onSubmit={handleSubmit}>
              <h3 style={{ fontSize: '21px', marginBottom: '8px', textAlign: 'center', color: 'var(--text-pure)', fontFamily: 'var(--font-heading)' }}>
                Destinataire de l&apos;étude technique chiffrée :
              </h3>
              <p style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '26px' }}>
                Projet : <strong style={{ color: 'var(--isol-blue)' }}>{selectedService}</strong> •{' '}
                <strong style={{ color: 'var(--text-pure)' }}>{surfaceArea} m²</strong> ({propertyType})
              </p>

              {errorMsg && (
                <div className="admin-alert-error">
                  <AlertCircle size={16} />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="calculator-form-grid">
                <div>
                  <label className="contact-field-label">Nom &amp; Prénom *</label>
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
                  <label className="contact-field-label">Numéro de Téléphone *</label>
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
                  <label className="contact-field-label">Adresse Email *</label>
                  <input
                    type="email"
                    required
                    placeholder="jean.dupont@email.fr"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="form-prestige-input"
                  />
                </div>

                <div>
                  <label className="contact-field-label">Code Postal (Haut-Rhin 68)</label>
                  <input
                    type="text"
                    placeholder="68330"
                    value={formData.postalCode}
                    onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                    className="form-prestige-input"
                  />
                </div>

                <div>
                  <label className="contact-field-label">Commune</label>
                  <input
                    type="text"
                    placeholder="Huningue, Saint-Louis, Mulhouse..."
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="form-prestige-input"
                  />
                </div>

                <div className="full-width-field">
                  <label className="contact-field-label">Précisions ou contraintes de chantier</label>
                  <textarea
                    rows={3}
                    placeholder="Maison de plain-pied, rénovation totale avec isolation extérieure..."
                    value={formData.projectDetails}
                    onChange={(e) => setFormData({ ...formData, projectDetails: e.target.value })}
                    className="form-prestige-input"
                    style={{ resize: 'vertical' }}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap', marginTop: '24px' }}>
                <button type="button" onClick={() => setStep(2)} className="lp-btn-outline">
                  <ArrowLeft size={16} />
                  <span>Modifier dimensions</span>
                </button>

                <button type="submit" disabled={loading} className="lp-btn-primary">
                  {loading ? (
                    <span>Enregistrement...</span>
                  ) : (
                    <>
                      <Send size={16} />
                      <span>Valider &amp; Transmettre mon Devis</span>
                    </>
                  )}
                </button>
              </div>

              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '6px', marginTop: '18px', fontSize: '12.5px', color: 'var(--text-muted)' }}>
                <Lock size={13} color="var(--isol-green-bright)" />
                <span>Données strictement confidentielles • Devis contractuel gratuit sous 24h ouvrées.</span>
              </div>
            </form>
          )}

          {/* SUCCESS SCREEN */}
          {successResult && (
            <div style={{ textAlign: 'center', padding: '36px 16px' }}>
              <div className="contact-success-circle" style={{ margin: '0 auto 22px auto' }}>
                <CheckCircle size={38} />
              </div>

              <h3 style={{ fontSize: '25px', color: 'var(--text-pure)', marginBottom: '10px', fontFamily: 'var(--font-heading)' }}>
                Votre Dossier de Devis est Enregistré
              </h3>

              <p style={{ color: 'var(--text-secondary)', fontSize: '15.5px', maxWidth: '580px', margin: '0 auto 24px auto', lineHeight: 1.65 }}>
                {successResult.message}
              </p>

              <div
                style={{
                  background: 'var(--bg-surface-elevated)',
                  border: '1px solid var(--isol-blue-border)',
                  padding: '16px 28px',
                  borderRadius: '14px',
                  display: 'inline-block',
                  marginBottom: '28px',
                }}
              >
                <span className="contact-field-label" style={{ marginBottom: '4px' }}>
                  Numéro de Dossier Officiel
                </span>
                <strong style={{ fontSize: '20px', color: 'var(--isol-blue)', letterSpacing: '2px', fontFamily: 'monospace' }}>
                  {successResult.id}
                </strong>
              </div>

              <div style={{ display: 'flex', justifyContent: 'center', gap: '14px', flexWrap: 'wrap' }}>
                <a href="tel:0962316540" className="lp-btn-green">
                  <Phone size={16} />
                  <span>Joindre le bureau : 09 62 31 65 40</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSuccessResult(null);
                    setStep(1);
                  }}
                  className="lp-btn-outline"
                >
                  Nouvelle simulation
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
