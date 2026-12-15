'use client';

import React, { useEffect, useState } from 'react';
import { Download, Smartphone, Share, PlusSquare, X, CheckCircle2 } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export default function AdminPwaInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIos, setIsIos] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [showIosGuide, setShowIosGuide] = useState(false);
  const [justInstalled, setJustInstalled] = useState(false);

  useEffect(() => {
    // 1. Register service worker
    if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => {});
    }

    // 2. Detect if already running as installed standalone PWA
    const standaloneMatch =
      window.matchMedia('(display-mode: standalone)').matches ||
      Boolean((window.navigator as Navigator & { standalone?: boolean }).standalone);

    if (standaloneMatch) {
      setIsInstalled(true);
      return;
    }

    // 3. Detect iOS Safari
    const ua = window.navigator.userAgent.toLowerCase();
    const iosDevice = /iphone|ipad|ipod/.test(ua);
    const isSafari = /safari/.test(ua) && !/crios|fxios|edgios/.test(ua);
    if (iosDevice && isSafari) {
      setIsIos(true);
    }

    // 4. Listen for native Android/Chrome/Edge PWA install event
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
      setJustInstalled(true);
      setTimeout(() => setJustInstalled(false), 4000);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === 'accepted') {
        setDeferredPrompt(null);
      }
      return;
    }

    // Fallback instructions for iOS or desktop browsers without beforeinstallprompt
    setShowIosGuide(true);
  };

  if (justInstalled) {
    return (
      <div className="admin-pwa-banner installed">
        <CheckCircle2 size={18} />
        <span>ISOL Admin installée sur votre écran d&apos;accueil !</span>
      </div>
    );
  }

  if (isInstalled || dismissed) {
    return null;
  }

  // Show banner when native prompt is ready, OR on iOS Safari, OR on mobile screens (< 900px)
  return (
    <>
      <div className="admin-pwa-banner">
        <div className="admin-pwa-left">
          <div className="admin-pwa-icon">
            <Smartphone size={18} />
          </div>
          <div style={{ minWidth: 0 }}>
            <div className="admin-pwa-title">Installer ISOL Admin</div>
            <div className="admin-pwa-sub">
              {deferredPrompt
                ? 'Accès 1-clic depuis votre écran d’accueil'
                : isIos
                  ? 'Ajoutez sur votre iPhone pour un accès direct'
                  : 'Installez l’app sur votre mobile'}
            </div>
          </div>
        </div>

        <div className="admin-pwa-actions">
          <button type="button" onClick={handleInstallClick} className="admin-pwa-install-btn">
            <Download size={14} />
            <span>Installer</span>
          </button>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            className="admin-pwa-close-btn"
            aria-label="Masquer"
          >
            <X size={15} />
          </button>
        </div>
      </div>

      {/* Install Guide Sheet (for iOS Safari or browsers without auto prompt) */}
      {showIosGuide && (
        <div className="admin-sheet-overlay" onClick={() => setShowIosGuide(false)}>
          <div className="admin-sheet-dialog" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '460px' }}>
            <div className="admin-sheet-handle" />
            <div className="admin-sheet-header">
              <div>
                <h3 style={{ fontSize: '19px', fontFamily: 'var(--font-heading)' }}>
                  Installer ISOL Admin sur Mobile
                </h3>
                <p style={{ fontSize: '12.5px', color: 'var(--text-secondary)' }}>
                  Accès rapide en plein écran comme une application native
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowIosGuide(false)}
                className="service-modal-close"
                style={{ position: 'static' }}
                aria-label="Fermer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="admin-sheet-body" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div className="admin-pwa-step">
                <div className="admin-pwa-step-num">1</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: '14px', color: 'var(--text-pure)', marginBottom: '3px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Share size={15} color="var(--isol-blue)" />
                    <span>{isIos ? 'Appuyez sur le bouton Partager' : 'Ouvrez le menu du navigateur (⋮)'}</span>
                  </div>
                  <p style={{ fontSize: '12.5px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    {isIos
                      ? 'En bas de votre écran Safari (icône carré avec une flèche vers le haut).'
                      : 'En haut à droite de Chrome / Edge sur Android.'}
                  </p>
                </div>
              </div>

              <div className="admin-pwa-step">
                <div className="admin-pwa-step-num">2</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: '14px', color: 'var(--text-pure)', marginBottom: '3px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <PlusSquare size={15} color="var(--isol-green-bright)" />
                    <span>Sélectionnez « Sur l&apos;écran d&apos;accueil »</span>
                  </div>
                  <p style={{ fontSize: '12.5px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Confirmez en appuyant sur <strong>Ajouter</strong> / <strong>Installer</strong>. L&apos;icône <strong>ISOL Admin</strong> apparaîtra sur votre téléphone.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowIosGuide(false)}
                className="btn-brand-primary"
                style={{ width: '100%', justifyContent: 'center', padding: '13px', marginTop: '4px' }}
              >
                Compris
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

