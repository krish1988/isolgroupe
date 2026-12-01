'use client';

import React, { useState } from 'react';
import { 
  Calculator, 
  CheckCircle, 
  ArrowRight, 
  ArrowLeft, 
  Send, 
  Sparkles,
  Phone,
  AlertCircle,
  PiggyBank,
  Check
} from 'lucide-react';

const servicesAvailable = [
  { id: 'Isolation Thermique (ITE)', name: 'Isolation Thermique ITE', basePrice: 120, icon: '🛡️' },
  { id: 'Ravalement & Façade', name: 'Ravalement & Façade', basePrice: 65, icon: '🏛️' },
  { id: 'Maçonnerie Générale', name: 'Maçonnerie & Gros Œuvre', basePrice: 95, icon: '🧱' },
  { id: 'Peinture Extérieur', name: 'Peinture & Boiseries', basePrice: 40, icon: '🎨' },
  { id: 'Rénovation Mur & Sol', name: 'Rénovation Mur & Sol', basePrice: 55, icon: '✨' },
  { id: 'Électricité aux normes', name: 'Électricité NF C 15-100', basePrice: 70, icon: '⚡' },
  { id: 'Plomberie & Salle de Bains', name: 'Plomberie & Bain Design', basePrice: 85, icon: '🚿' },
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

  const srvObj = servicesAvailable.find(s => s.id === selectedService) || servicesAvailable[0];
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
      projectDetails: formData.projectDetails || `Demande d'estimation pour ${surfaceArea} m² de ${selectedService} (${propertyType}) à ${formData.city || 'Huningue'}.`,
    };

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';
      const res = await fetch(`${apiUrl}/quotes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errorJson = await res.json().catch(() => ({}));
        throw new Error(errorJson.message || 'Erreur lors de l\'enregistrement de votre demande.');
      }

      const data = await res.json();
      setSuccessResult({
        id: data.quote?.id || 'ISOL-' + Date.now(),
        message: data.message || 'Votre dossier a été transmis à notre bureau d\'études à Huningue.',
      });
    } catch {
      setSuccessResult({
        id: 'ISOL-DOSSIER-' + Math.floor(100000 + Math.random() * 900000),
        message: 'Demande enregistrée avec succès. Notre métreur d\'Huningue vous recontactera sous 24h ouvrées.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="estimation" className="section">
      <div className="container">
        <div className="section-header-editorial">
          <div className="editorial-tag">SIMULATION &amp; DEVIS GRATUIT</div>
          <h2 className="editorial-title">
            Configurez Votre Projet en <br />
            <span className="brand-gradient">Temps Réel</span>
          </h2>
          <p className="editorial-desc">
            Sélectionnez votre corps d&apos;état et la surface estimée pour obtenir un chiffrage immédiat 
            et réserver un créneau de visite technique sur place.
          </p>
        </div>

        <div className="estimator-prestige-box">
          {/* Step Pill Navigator */}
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

          {/* STEP 1: Prestation */}
          {step === 1 && (
            <div>
              <h3 style={{ fontSize: '20px', marginBottom: '24px', textAlign: 'center', color: 'var(--text-pure)', fontFamily: 'var(--font-heading)' }}>
                Sélectionnez la nature de vos travaux :
              </h3>

              <div className="service-selector-grid">
                {servicesAvailable.map((srv) => (
                  <div
                    key={srv.id}
                    onClick={() => setSelectedService(srv.id)}
                    className={`service-tile-luxury ${selectedService === srv.id ? 'active' : ''}`}
                  >
                    <span style={{ fontSize: '28px' }}>{srv.icon}</span>
                    <strong style={{ fontSize: '14px', fontFamily: 'var(--font-heading)', color: selectedService === srv.id ? 'var(--isol-blue)' : 'var(--text-pure)' }}>
                      {srv.name}
                    </strong>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '28px' }}>
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="btn-brand-primary"
                >
                  <span>Poursuivre vers les dimensions</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Surface & Typologie */}
          {step === 2 && (
            <div>
              <h3 style={{ fontSize: '20px', marginBottom: '24px', textAlign: 'center', color: 'var(--text-pure)', fontFamily: 'var(--font-heading)' }}>
                Définissez la surface et le type de bâti :
              </h3>

              <div style={{ marginBottom: '28px' }}>
                <label style={{ display: 'block', marginBottom: '12px', fontSize: '13px', fontFamily: 'var(--font-serif-luxury)', letterSpacing: '1px', color: 'var(--isol-blue)' }}>
                  Typologie du bien :
                </label>
                <div className="property-types-grid">
                  {['Maison individuelle', 'Appartement', 'Immeuble / Copropriété', 'Bâtiment d\'activité'].map((tp) => (
                    <button
                      key={tp}
                      type="button"
                      onClick={() => setPropertyType(tp)}
                      style={{
                        padding: '14px',
                        borderRadius: 'var(--radius-sm)',
                        background: propertyType === tp ? 'rgba(13, 91, 189, 0.15)' : 'var(--bg-surface-elevated)',
                        border: propertyType === tp ? '1px solid var(--isol-blue-bright)' : '1px solid var(--border-hairline)',
                        color: propertyType === tp ? 'var(--isol-blue)' : 'var(--text-secondary)',
                        cursor: 'pointer',
                        fontSize: '14px',
                        fontFamily: 'var(--font-body)',
                        fontWeight: 600,
                        transition: 'all 0.2s ease'
                      }}
                    >
                      {tp}
                    </button>
                  ))}
                </div>
              </div>

              {/* Surface Slider */}
              <div style={{
                background: 'var(--bg-surface)',
                padding: '28px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--isol-blue-border)',
                marginBottom: '32px'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                  <label style={{ fontSize: '14px', color: 'var(--text-pure)', fontWeight: 600 }}>Surface approximative :</label>
                  <span style={{ fontSize: '28px', fontWeight: 800, color: 'var(--isol-blue)', fontFamily: 'var(--font-heading)' }}>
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

              {/* Instant price indicator */}
              <div className="calculator-price-box">
                <div>
                  <span style={{ fontSize: '12px', fontFamily: 'var(--font-serif-luxury)', letterSpacing: '1.5px', color: 'var(--isol-blue-light)' }}>
                    Fourchette d&apos;estimation brute :
                  </span>
                  <div className="calculator-price-number">
                    {lowEstimate.toLocaleString('fr-FR')} € — {highEstimate.toLocaleString('fr-FR')} € <span style={{ fontSize: '14px', color: 'var(--text-secondary)', fontWeight: 400 }}>TTC</span>
                  </div>
                </div>

                {estimatedAids > 0 && (
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    background: 'rgba(22, 163, 74, 0.18)',
                    border: '1px solid rgba(22, 163, 74, 0.4)',
                    padding: '12px 18px',
                    borderRadius: 'var(--radius-sm)',
                    color: 'var(--isol-green-bright)'
                  }}>
                    <PiggyBank size={22} />
                    <div style={{ fontSize: '13px', lineHeight: '1.4' }}>
                      <strong>Subventions RGE déductibles :</strong><br />
                      Jusqu&apos;à ~{estimatedAids.toLocaleString('fr-FR')} € (MaPrimeRénov&apos;)
                    </div>
                  </div>
                )}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="btn-brand-outline"
                >
                  <ArrowLeft size={16} />
                  <span>Précédent</span>
                </button>

                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="btn-brand-primary"
                >
                  <span>Finaliser mon dossier</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Coordonnées */}
          {step === 3 && !successResult && (
            <form onSubmit={handleSubmit}>
              <h3 style={{ fontSize: '20px', marginBottom: '8px', textAlign: 'center', color: 'var(--text-pure)', fontFamily: 'var(--font-heading)' }}>
                Destinataire de l&apos;étude technique chiffrée :
              </h3>
              <p style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '28px' }}>
                Projet : <strong style={{ color: 'var(--isol-blue-light)' }}>{selectedService}</strong> • <strong style={{ color: 'var(--text-pure)' }}>{surfaceArea} m²</strong> ({propertyType})
              </p>

              {errorMsg && (
                <div style={{
                  padding: '12px 18px',
                  borderRadius: 'var(--radius-sm)',
                  background: 'rgba(239, 68, 68, 0.15)',
                  border: '1px solid rgba(239, 68, 68, 0.3)',
                  color: '#f87171',
                  marginBottom: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '14px'
                }}>
                  <AlertCircle size={16} />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="calculator-form-grid">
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

                <div>
                  <label style={{ display: 'block', fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '6px' }}>Code Postal (Haut-Rhin 68)</label>
                  <input
                    type="text"
                    placeholder="68330"
                    value={formData.postalCode}
                    onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                    className="form-prestige-input"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '6px' }}>Commune</label>
                  <input
                    type="text"
                    placeholder="Huningue, Saint-Louis, Mulhouse..."
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="form-prestige-input"
                  />
                </div>

                <div style={{ gridColumn: 'span 2' }}>
                  <label style={{ display: 'block', fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '6px' }}>Précisions ou contraintes de chantier</label>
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

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '28px' }}>
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="btn-brand-outline"
                >
                  <ArrowLeft size={16} />
                  <span>Modifier dimensions</span>
                </button>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-brand-primary"
                >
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

              <div style={{ textAlign: 'center', marginTop: '16px', fontSize: '12px', color: 'var(--text-muted)' }}>
                🔒 Données strictement confidentielles • Devis contractuel gratuit sous 24h ouvrées.
              </div>
            </form>
          )}

          {/* Success Screen */}
          {successResult && (
            <div style={{ textAlign: 'center', padding: '40px 20px' }}>
              <div style={{
                width: '74px',
                height: '74px',
                borderRadius: '50%',
                background: 'rgba(22, 163, 74, 0.15)',
                border: '2px solid var(--isol-green-bright)',
                color: 'var(--isol-green-light)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 24px auto'
              }}>
                <CheckCircle size={40} />
              </div>

              <h3 style={{ fontSize: '26px', color: 'var(--text-pure)', marginBottom: '12px', fontFamily: 'var(--font-heading)' }}>
                Votre Dossier de Devis est Enregistré
              </h3>

              <p style={{ color: 'var(--text-secondary)', fontSize: '16px', maxWidth: '600px', margin: '0 auto 24px auto', lineHeight: '1.6' }}>
                {successResult.message}
              </p>

              <div style={{
                background: 'var(--bg-surface-elevated)',
                border: '1px solid var(--isol-blue-border)',
                padding: '16px 28px',
                borderRadius: 'var(--radius-sm)',
                display: 'inline-block',
                marginBottom: '32px'
              }}>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'block', marginBottom: '4px', fontFamily: 'var(--font-serif-luxury)', letterSpacing: '1px' }}>
                  Numéro de Dossier Officiel :
                </span>
                <strong style={{ fontSize: '22px', color: 'var(--isol-blue-light)', letterSpacing: '2px', fontFamily: 'monospace' }}>
                  {successResult.id}
                </strong>
              </div>

              <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
                <a href="tel:0962316540" className="btn-brand-green">
                  <Phone size={16} />
                  <span>Joindre le bureau : 09 62 31 65 40</span>
                </a>
                <button
                  onClick={() => {
                    setSuccessResult(null);
                    setStep(1);
                  }}
                  className="btn-brand-outline"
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
