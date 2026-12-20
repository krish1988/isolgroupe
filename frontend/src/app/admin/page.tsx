'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  UploadCloud,
  Image as ImageIcon,
  Star,
  Trash2,
  Pencil,
  Search,
  Lock,
  LogOut,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  MapPin,
  X,
  Eye,
  EyeOff,
  Sun,
  Moon,
  FileText,
  Mail,
  Phone,
  Sparkles,
  RefreshCw,
  Plus,
  Camera,
} from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import AdminPwaInstall from '@/components/AdminPwaInstall';
import {
  API_BASE_URL,
  GALLERY_CATEGORIES,
  GalleryItem,
  resolveGalleryImageUrl,
} from '@/lib/galleryApi';

interface PendingFile {
  id: string;
  file: File;
  previewUrl: string;
  dataUrl: string;
  sizeLabel: string;
}

interface QuoteRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  city?: string;
  postalCode?: string;
  serviceType: string;
  propertyType?: string;
  surfaceArea?: number;
  budgetRange?: string;
  projectDetails: string;
  createdAt: string;
}

interface ContactRecord {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  createdAt: string;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} Ko`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} Mo`;
}

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Impossible de lire le fichier.'));
    reader.readAsDataURL(file);
  });
}

function cleanFileTitle(name: string): string {
  return name
    .replace(/\.[^.]+$/, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export default function AdminPage() {
  const { theme, toggleTheme } = useTheme();

  // Auth state
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [emailInput, setEmailInput] = useState('contact@isolgroupe.fr');
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  // Dashboard tabs & mobile upload sheet
  const [activeTab, setActiveTab] = useState<'gallery' | 'quotes' | 'contacts'>('gallery');
  const [mobileUploadOpen, setMobileUploadOpen] = useState(false);
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [quotes, setQuotes] = useState<QuoteRecord[]>([]);
  const [contacts, setContacts] = useState<ContactRecord[]>([]);
  const [loadingData, setLoadingData] = useState(false);

  // Filter / search
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('Tous');

  // Upload studio state
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [pendingFiles, setPendingFiles] = useState<PendingFile[]>([]);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<string>(GALLERY_CATEGORIES[0]);
  const [location, setLocation] = useState('Huningue (68330)');
  const [description, setDescription] = useState('');
  const [featured, setFeatured] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState('');

  // Edit modal & delete confirm
  const [editingItem, setEditingItem] = useState<GalleryItem | null>(null);
  const [editSaving, setEditSaving] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Toast
  const [toast, setToast] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const showToast = useCallback((type: 'success' | 'error', text: string) => {
    setToast({ type, text });
    setTimeout(() => {
      setToast((curr) => (curr?.text === text ? null : curr));
    }, 3600);
  }, []);

  const fetchAllData = useCallback(async () => {
    setLoadingData(true);
    const authHeaders = {
      'x-admin-email': adminEmail,
      'x-admin-pass': adminPassword,
    };
    try {
      const [galRes, quotesRes, contactsRes] = await Promise.all([
        fetch(`${API_BASE_URL}/gallery`, { cache: 'no-store' }),
        fetch(`${API_BASE_URL}/quotes`, { cache: 'no-store', headers: authHeaders }),
        fetch(`${API_BASE_URL}/contact`, { cache: 'no-store', headers: authHeaders }),
      ]);

      if (galRes.ok) {
        const galData = await galRes.json();
        setItems(Array.isArray(galData) ? galData : []);
      }
      if (quotesRes.ok) {
        const qData = await quotesRes.json();
        setQuotes(Array.isArray(qData) ? qData : []);
      }
      if (contactsRes.ok) {
        const cData = await contactsRes.json();
        setContacts(Array.isArray(cData) ? cData : []);
      }
    } catch {
      showToast('error', 'Impossible de joindre le serveur API.');
    } finally {
      setLoadingData(false);
    }
  }, [adminEmail, adminPassword, showToast]);

  // Restore session if already signed in
  useEffect(() => {
    try {
      const savedEmail = sessionStorage.getItem('isol-admin-email');
      const savedPass = sessionStorage.getItem('isol-admin-pass');
      if (savedEmail && savedPass) {
        setAdminEmail(savedEmail);
        setAdminPassword(savedPass);
        setIsAuthenticated(true);
      }
    } catch {}
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      fetchAllData();
    }
  }, [isAuthenticated, fetchAllData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError('');

    const normalizedEmail = emailInput.trim().toLowerCase();

    try {
      const res = await fetch(`${API_BASE_URL}/gallery/auth`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: normalizedEmail, password: passwordInput }),
      });
      const data = await res.json();
      if (res.ok && data.valid) {
        setAdminEmail(normalizedEmail);
        setAdminPassword(passwordInput);
        setIsAuthenticated(true);
        try {
          sessionStorage.setItem('isol-admin-email', normalizedEmail);
          sessionStorage.setItem('isol-admin-pass', passwordInput);
        } catch {}
      } else {
        setAuthError('Adresse email ou mot de passe incorrect. Veuillez réessayer.');
      }
    } catch {
      setAuthError('Serveur API inaccessible sur http://localhost:4000.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setAdminEmail('');
    setAdminPassword('');
    setPasswordInput('');
    try {
      sessionStorage.removeItem('isol-admin-email');
      sessionStorage.removeItem('isol-admin-pass');
    } catch {}
  };

  const processSelectedFiles = async (fileList: FileList | File[]) => {
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];
    const filesArray = Array.from(fileList);
    const added: PendingFile[] = [];

    for (const file of filesArray) {
      if (!validTypes.includes(file.type.toLowerCase())) {
        showToast('error', `Format non supporté : ${file.name} (JPG, PNG, WEBP, GIF uniquement)`);
        continue;
      }
      if (file.size > 15 * 1024 * 1024) {
        showToast('error', `${file.name} dépasse 15 Mo.`);
        continue;
      }
      const dataUrl = await fileToDataUrl(file);
      added.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        file,
        previewUrl: dataUrl,
        dataUrl,
        sizeLabel: formatFileSize(file.size),
      });
    }

    if (added.length > 0) {
      setPendingFiles((prev) => [...prev, ...added]);
      if (!title && added.length === 1) {
        setTitle(cleanFileTitle(added[0].file.name));
      }
    }
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files?.length) {
      await processSelectedFiles(e.dataTransfer.files);
    }
  };

  const handleUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pendingFiles.length === 0) {
      showToast('error', 'Veuillez sélectionner ou glisser au moins une photo.');
      return;
    }

    setUploading(true);
    let successCount = 0;

    try {
      for (let i = 0; i < pendingFiles.length; i++) {
        const pf = pendingFiles[i];
        setUploadProgress(`Téléversement ${i + 1} / ${pendingFiles.length}...`);

        const computedTitle =
          pendingFiles.length === 1
            ? title.trim() || cleanFileTitle(pf.file.name) || 'Réalisation ISOL GROUPE'
            : title.trim()
              ? `${title.trim()} (${i + 1})`
              : cleanFileTitle(pf.file.name) || `Réalisation ISOL GROUPE #${i + 1}`;

        const res = await fetch(`${API_BASE_URL}/gallery`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-admin-email': adminEmail,
            'x-admin-pass': adminPassword,
          },
          body: JSON.stringify({
            title: computedTitle,
            category,
            location: location.trim() || 'Huningue (68330)',
            description: description.trim(),
            featured,
            imageData: pf.dataUrl,
            fileName: pf.file.name,
          }),
        });

        if (!res.ok) {
          const err = await res.json().catch(() => ({}));
          throw new Error(err.message || 'Erreur lors du téléversement.');
        }

        const data = await res.json();
        if (data.item) {
          setItems((prev) => [data.item, ...prev]);
          successCount++;
        }
      }

      setPendingFiles([]);
      setTitle('');
      setDescription('');
      setFeatured(false);
      setMobileUploadOpen(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
      if (cameraInputRef.current) cameraInputRef.current.value = '';

      showToast(
        'success',
        successCount > 1
          ? `${successCount} photos publiées dans la galerie !`
          : 'Photo publiée dans la galerie !',
      );
    } catch (err) {
      showToast('error', (err as Error).message || 'Échec du téléversement.');
    } finally {
      setUploading(false);
      setUploadProgress('');
    }
  };

  const handleToggleFeatured = async (item: GalleryItem) => {
    try {
      const res = await fetch(`${API_BASE_URL}/gallery/${item.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-email': adminEmail,
          'x-admin-pass': adminPassword,
        },
        body: JSON.stringify({ featured: !item.featured }),
      });
      if (!res.ok) throw new Error('Erreur de mise à jour');
      const data = await res.json();
      setItems((prev) => prev.map((it) => (it.id === item.id ? data.item : it)));
      showToast('success', data.item.featured ? 'Photo mise « À la une ».' : 'Retirée de « À la une ».');
    } catch {
      showToast('error', 'Impossible de modifier le statut.');
    }
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;
    setEditSaving(true);
    try {
      const res = await fetch(`${API_BASE_URL}/gallery/${editingItem.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-email': adminEmail,
          'x-admin-pass': adminPassword,
        },
        body: JSON.stringify({
          title: editingItem.title,
          category: editingItem.category,
          location: editingItem.location,
          description: editingItem.description,
          featured: editingItem.featured,
        }),
      });
      if (!res.ok) throw new Error('Erreur lors de la sauvegarde.');
      const data = await res.json();
      setItems((prev) => prev.map((it) => (it.id === editingItem.id ? data.item : it)));
      setEditingItem(null);
      showToast('success', 'Modifications enregistrées.');
    } catch {
      showToast('error', 'Impossible d’enregistrer les modifications.');
    } finally {
      setEditSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`${API_BASE_URL}/gallery/${id}`, {
        method: 'DELETE',
        headers: {
          'x-admin-email': adminEmail,
          'x-admin-pass': adminPassword,
        },
      });
      if (!res.ok) throw new Error('Erreur de suppression');
      setItems((prev) => prev.filter((it) => it.id !== id));
      setConfirmDeleteId(null);
      showToast('success', 'Photo supprimée de la galerie.');
    } catch {
      showToast('error', 'Impossible de supprimer cette photo.');
    }
  };

  const filteredItems = items.filter((item) => {
    const matchesCat = filterCategory === 'Tous' || item.category === filterCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.location.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  // Reusable Upload Form JSX (used in Desktop Sidebar & Mobile Slide-Up Sheet)
  const renderUploadForm = () => (
    <form onSubmit={handleUploadSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Hidden File Inputs */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        multiple
        style={{ display: 'none' }}
        onChange={(e) => {
          if (e.target.files?.length) processSelectedFiles(e.target.files);
        }}
      />
      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        style={{ display: 'none' }}
        onChange={(e) => {
          if (e.target.files?.length) processSelectedFiles(e.target.files);
        }}
      />

      {/* Quick Mobile Camera + Gallery Pick Buttons */}
      <div className="admin-mobile-pick-row">
        <button
          type="button"
          onClick={() => cameraInputRef.current?.click()}
          className="admin-pick-tile camera"
        >
          <Camera size={20} />
          <span>Prendre Photo</span>
        </button>
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="admin-pick-tile gallery"
        >
          <UploadCloud size={20} />
          <span>Photothèque</span>
        </button>
      </div>

      {/* Desktop Dropzone */}
      <div
        className={`admin-dropzone ${isDragging ? 'dragging' : ''}`}
        onClick={() => fileInputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
      >
        <div className="admin-dropzone-icon">
          <UploadCloud size={28} color="var(--isol-blue)" />
        </div>
        <div style={{ fontWeight: 700, fontSize: '14.5px', color: 'var(--text-pure)' }}>
          Glissez vos photos ici ou cliquez
        </div>
        <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
          JPG, PNG, WEBP • Multi-sélection acceptée (max 15 Mo)
        </div>
      </div>

      {/* Instant Preview Queue */}
      {pendingFiles.length > 0 && (
        <div className="admin-preview-queue">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <span style={{ fontSize: '12.5px', fontWeight: 700, color: 'var(--isol-blue)' }}>
              {pendingFiles.length} photo{pendingFiles.length > 1 ? 's' : ''} prête{pendingFiles.length > 1 ? 's' : ''}
            </span>
            <button
              type="button"
              onClick={() => setPendingFiles([])}
              style={{ background: 'none', border: 'none', color: '#ef4444', fontSize: '12px', cursor: 'pointer', fontWeight: 700 }}
            >
              Tout vider
            </button>
          </div>
          <div className="admin-preview-grid">
            {pendingFiles.map((pf) => (
              <div key={pf.id} className="admin-preview-thumb">
                <img src={pf.previewUrl} alt={pf.file.name} />
                <span className="admin-preview-size">{pf.sizeLabel}</span>
                <button
                  type="button"
                  onClick={() => setPendingFiles((prev) => prev.filter((item) => item.id !== pf.id))}
                  className="admin-preview-remove"
                  aria-label="Retirer"
                >
                  <X size={12} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Metadata Inputs */}
      <div>
        <label className="admin-field-label">Titre du chantier *</label>
        <input
          type="text"
          required={pendingFiles.length <= 1}
          placeholder="Ex : Isolation ITE & Ravalement Villa"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="form-prestige-input"
        />
      </div>

      <div className="admin-form-two-col">
        <div>
          <label className="admin-field-label">Catégorie</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="form-prestige-input"
            style={{ cursor: 'pointer' }}
          >
            {GALLERY_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="admin-field-label">Ville / Secteur</label>
          <input
            type="text"
            placeholder="Huningue (68330)"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="form-prestige-input"
          />
        </div>
      </div>

      <div>
        <label className="admin-field-label">Description courte</label>
        <textarea
          rows={3}
          placeholder="Détails des matériaux, épaisseur isolant, finitions..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="form-prestige-input"
          style={{ resize: 'vertical' }}
        />
      </div>

      <label className="admin-featured-toggle">
        <input
          type="checkbox"
          checked={featured}
          onChange={(e) => setFeatured(e.target.checked)}
          style={{ accentColor: 'var(--isol-blue)', width: '18px', height: '18px', cursor: 'pointer' }}
        />
        <div>
          <div style={{ fontSize: '13.5px', fontWeight: 700, color: 'var(--text-pure)' }}>
            Mettre en avant (« À la une »)
          </div>
          <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
            Affiche la photo en format large dans la galerie
          </div>
        </div>
      </label>

      <button
        type="submit"
        disabled={uploading || pendingFiles.length === 0}
        className="btn-brand-primary"
        style={{ width: '100%', justifyContent: 'center', padding: '15px', opacity: pendingFiles.length === 0 ? 0.55 : 1 }}
      >
        <UploadCloud size={17} />
        <span>
          {uploading
            ? uploadProgress || 'Publication...'
            : pendingFiles.length > 1
              ? `Publier ${pendingFiles.length} Photos`
              : 'Publier dans la Galerie'}
        </span>
      </button>
    </form>
  );

  // =========================================================================
  // LOGIN GATE
  // =========================================================================
  if (!isAuthenticated) {
    return (
      <div className="admin-login-screen">
        <div className="card-prestige admin-login-card">
          <div style={{ textAlign: 'center', marginBottom: '26px' }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
              <Image
                src={theme === 'dark' ? '/logo-horizontal-dark.svg' : '/logo-horizontal.svg'}
                alt="ISOL GROUPE"
                width={200}
                height={46}
                style={{ height: '42px', width: 'auto', objectFit: 'contain' }}
              />
            </div>

            <div className="admin-lock-badge">
              <Lock size={22} color="var(--isol-blue)" />
            </div>

            <h1 style={{ fontSize: '24px', marginBottom: '8px', fontFamily: 'var(--font-heading)' }}>
              Espace Administrateur
            </h1>
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
              Gérez la galerie photos, vos réalisations et les demandes clients ISOL GROUPE.
            </p>
          </div>

          {authError && (
            <div className="admin-alert-error">
              <AlertCircle size={16} />
              <span>{authError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label className="admin-field-label" htmlFor="admin-email-input">
                Adresse Email Administrateur
              </label>
              <div className="contact-input-wrap">
                <Mail size={16} className="contact-input-icon" />
                <input
                  id="admin-email-input"
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="contact@isolgroupe.fr"
                  className="contact-modern-input"
                />
              </div>
            </div>

            <div>
              <label className="admin-field-label" htmlFor="admin-pass-input">
                Mot de passe
              </label>
              <div className="contact-input-wrap">
                <Lock size={16} className="contact-input-icon" />
                <input
                  id="admin-pass-input"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="Entrez votre mot de passe"
                  className="contact-modern-input"
                  style={{ paddingRight: '46px' }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="admin-eye-btn"
                  aria-label={showPassword ? 'Masquer' : 'Afficher'}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '8px', lineHeight: 1.5 }}>
                Compte : <code style={{ color: 'var(--isol-blue)', fontWeight: 700 }}>contact@isolgroupe.fr</code> • Mot de passe : <code style={{ color: 'var(--isol-blue)', fontWeight: 700 }}>isol2026</code>
              </div>
            </div>

            <button
              type="submit"
              disabled={authLoading}
              className="btn-brand-primary"
              style={{ width: '100%', justifyContent: 'center', padding: '15px', marginTop: '4px' }}
            >
              {authLoading ? 'Vérification...' : 'Connexion au Studio Admin'}
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: '22px', paddingTop: '18px', borderTop: 'var(--border-hairline)' }}>
            <Link href="/" style={{ fontSize: '13.5px', color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: 600 }}>
              ← Retour au site public ISOL GROUPE
            </Link>
          </div>
          <div style={{ marginTop: '16px' }}>
            <AdminPwaInstall />
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // AUTHENTICATED ADMIN DASHBOARD (DESKTOP STUDIO + NATIVE MOBILE UX)
  // =========================================================================
  const featuredCount = items.filter((i) => i.featured).length;

  return (
    <div className="admin-page-shell">
      {/* Compact Sticky Topbar */}
      <header className="admin-topbar">
        <div className="container admin-topbar-inner">
          <div className="admin-topbar-brand">
            <Link href="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', minWidth: 0 }}>
              <Image
                src={theme === 'dark' ? '/logo-horizontal-dark.svg' : '/logo-horizontal.svg'}
                alt="ISOL GROUPE"
                width={170}
                height={40}
                className="admin-topbar-logo"
              />
            </Link>
            <span className="admin-studio-pill">
              <Sparkles size={11} />
              <span className="admin-desktop-only">ADMIN STUDIO</span>
              <span className="admin-mobile-only">ADMIN</span>
            </span>
          </div>

          <div className="admin-topbar-actions">
            <span className="admin-email-chip admin-desktop-only">
              <Mail size={13} color="var(--isol-blue)" />
              <span>{adminEmail}</span>
            </span>

            <button
              type="button"
              onClick={toggleTheme}
              className="admin-icon-pill"
              title="Basculer le thème"
              aria-label="Basculer le thème"
            >
              {theme === 'light' ? <Moon size={16} color="var(--isol-blue)" /> : <Sun size={16} color="#eab308" />}
              <span className="admin-desktop-only">{theme === 'light' ? 'Sombre' : 'Clair'}</span>
            </button>

            <Link
              href="/#galerie"
              className="admin-icon-pill"
              title="Voir la Galerie publique"
              aria-label="Voir la Galerie publique"
            >
              <ExternalLink size={16} />
              <span className="admin-desktop-only">Voir la Galerie</span>
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="admin-logout-btn"
              title="Déconnexion"
              aria-label="Déconnexion"
            >
              <LogOut size={16} />
              <span className="admin-desktop-only">Quitter</span>
            </button>
          </div>
        </div>
      </header>

      <main className="container admin-main-content">
        <AdminPwaInstall />

        {/* Compact 2x2 Mobile / 4-col Desktop KPI Stats */}
        <div className="admin-stats-grid">
          <div className="card-prestige admin-stat-card" onClick={() => setActiveTab('gallery')} style={{ cursor: 'pointer' }}>
            <div className="admin-stat-icon blue">
              <ImageIcon size={20} />
            </div>
            <div>
              <div className="admin-stat-label">Photos</div>
              <div className="admin-stat-value">{items.length}</div>
            </div>
          </div>

          <div className="card-prestige admin-stat-card" onClick={() => setActiveTab('gallery')} style={{ cursor: 'pointer' }}>
            <div className="admin-stat-icon green">
              <Star size={20} />
            </div>
            <div>
              <div className="admin-stat-label">À la une</div>
              <div className="admin-stat-value">{featuredCount}</div>
            </div>
          </div>

          <div className="card-prestige admin-stat-card" onClick={() => setActiveTab('quotes')} style={{ cursor: 'pointer' }}>
            <div className="admin-stat-icon blue">
              <FileText size={20} />
            </div>
            <div>
              <div className="admin-stat-label">Devis</div>
              <div className="admin-stat-value">{quotes.length}</div>
            </div>
          </div>

          <div className="card-prestige admin-stat-card" onClick={() => setActiveTab('contacts')} style={{ cursor: 'pointer' }}>
            <div className="admin-stat-icon green">
              <Mail size={20} />
            </div>
            <div>
              <div className="admin-stat-label">Messages</div>
              <div className="admin-stat-value">{contacts.length}</div>
            </div>
          </div>
        </div>

        {/* Mobile Quick Action Banner (visible <= 768px on Gallery tab) */}
        {activeTab === 'gallery' && (
          <div className="admin-mobile-cta-banner">
            <div>
              <div style={{ fontWeight: 700, fontSize: '15px', color: '#ffffff' }}>
                Ajouter une réalisation
              </div>
              <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.8)' }}>
                Depuis votre appareil photo ou galerie
              </div>
            </div>
            <button
              type="button"
              onClick={() => setMobileUploadOpen(true)}
              className="admin-mobile-add-btn"
            >
              <Plus size={17} />
              <span>Ajouter</span>
            </button>
          </div>
        )}

        {/* Desktop Tab Bar */}
        <div className="admin-tabs-row admin-desktop-tabs">
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => setActiveTab('gallery')}
              className={`admin-tab-btn ${activeTab === 'gallery' ? 'active' : ''}`}
            >
              <ImageIcon size={16} />
              <span>Galerie Photos ({items.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('quotes')}
              className={`admin-tab-btn ${activeTab === 'quotes' ? 'active' : ''}`}
            >
              <FileText size={16} />
              <span>Devis Reçus ({quotes.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('contacts')}
              className={`admin-tab-btn ${activeTab === 'contacts' ? 'active' : ''}`}
            >
              <Mail size={16} />
              <span>Messages ({contacts.length})</span>
            </button>
          </div>

          <button
            type="button"
            onClick={fetchAllData}
            className="admin-refresh-btn"
            disabled={loadingData}
          >
            <RefreshCw size={14} className={loadingData ? 'spin-icon' : ''} />
            <span>Actualiser</span>
          </button>
        </div>

        {/* =============================================================== */}
        {/* TAB 1: GALLERY UPLOAD STUDIO + PHOTO MANAGER */}
        {/* =============================================================== */}
        {activeTab === 'gallery' && (
          <div className="admin-studio-layout">
            {/* LEFT: Desktop Upload Studio (hidden on mobile where Slide-Up Sheet handles uploads) */}
            <aside className="card-prestige admin-upload-panel admin-desktop-upload">
              <div style={{ marginBottom: '20px' }}>
                <span className="editorial-tag" style={{ marginBottom: '8px', fontSize: '11px' }}>
                  TÉLÉVERSEMENT DIRECT
                </span>
                <h2 style={{ fontSize: '22px', fontFamily: 'var(--font-heading)' }}>
                  Ajouter des Photos
                </h2>
                <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                  Glissez une ou plusieurs photos de chantier pour les publier immédiatement dans la galerie.
                </p>
              </div>
              {renderUploadForm()}
            </aside>

            {/* RIGHT: Gallery Library Manager */}
            <section className="admin-library-panel">
              <div className="card-prestige admin-toolbar-card">
                <div className="admin-library-toolbar">
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <div className="admin-search-box" style={{ flex: 1 }}>
                      <Search size={16} color="var(--text-muted)" />
                      <input
                        type="text"
                        placeholder="Rechercher un chantier, une ville..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                      {searchQuery && (
                        <button
                          type="button"
                          onClick={() => setSearchQuery('')}
                          style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', display: 'flex' }}
                          aria-label="Effacer"
                        >
                          <X size={15} />
                        </button>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={fetchAllData}
                      className="admin-mobile-refresh-btn"
                      disabled={loadingData}
                      aria-label="Actualiser"
                    >
                      <RefreshCw size={16} className={loadingData ? 'spin-icon' : ''} />
                    </button>
                  </div>

                  {/* Horizontal swipeable filter pills on mobile */}
                  <div className="admin-filter-pills">
                    {['Tous', ...GALLERY_CATEGORIES].map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setFilterCategory(cat)}
                        className={`gallery-filter-pill small ${filterCategory === cat ? 'active' : ''}`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {filteredItems.length === 0 ? (
                <div className="card-prestige" style={{ textAlign: 'center', padding: '48px 20px' }}>
                  <ImageIcon size={36} color="var(--text-muted)" style={{ marginBottom: '12px' }} />
                  <p style={{ color: 'var(--text-secondary)', marginBottom: '18px' }}>
                    Aucune photo trouvée dans cette catégorie.
                  </p>
                  <button
                    type="button"
                    onClick={() => setMobileUploadOpen(true)}
                    className="btn-brand-primary admin-mobile-only"
                    style={{ margin: '0 auto', padding: '12px 22px', fontSize: '12.5px' }}
                  >
                    <Plus size={16} />
                    <span>Ajouter une photo</span>
                  </button>
                </div>
              ) : (
                <div className="admin-photo-grid">
                  {filteredItems.map((item) => (
                    <div key={item.id} className="admin-photo-card">
                      <div className="admin-photo-media">
                        <img src={resolveGalleryImageUrl(item.imageUrl)} alt={item.title} loading="lazy" />
                        <span className="gallery-cat-badge admin-cat-pos">{item.category}</span>
                        {item.featured && (
                          <span className="gallery-featured-badge admin-star-pos">
                            <Star size={10} fill="#ffffff" />
                            <span>À la une</span>
                          </span>
                        )}
                      </div>

                      <div className="admin-photo-body">
                        <h3 className="admin-photo-title">{item.title}</h3>
                        <div className="admin-photo-meta">
                          <MapPin size={13} color="var(--isol-green-bright)" />
                          <span>{item.location}</span>
                        </div>
                        {item.description && (
                          <p className="admin-photo-desc">{item.description}</p>
                        )}

                        <div className="admin-photo-actions">
                          <button
                            type="button"
                            onClick={() => handleToggleFeatured(item)}
                            className={`admin-action-btn ${item.featured ? 'starred' : ''}`}
                            title={item.featured ? 'Retirer de la une' : 'Mettre à la une'}
                          >
                            <Star size={14} fill={item.featured ? 'currentColor' : 'none'} />
                            <span>{item.featured ? 'Une' : 'Vedette'}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setEditingItem({ ...item })}
                            className="admin-action-btn"
                            title="Modifier"
                          >
                            <Pencil size={14} />
                            <span>Modifier</span>
                          </button>

                          {confirmDeleteId === item.id ? (
                            <button
                              type="button"
                              onClick={() => handleDelete(item.id)}
                              className="admin-action-btn danger-confirm"
                            >
                              Confirmer
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(item.id)}
                              className="admin-action-btn danger"
                              title="Supprimer"
                              aria-label="Supprimer"
                            >
                              <Trash2 size={15} />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}

        {/* =============================================================== */}
        {/* TAB 2: QUOTES */}
        {/* =============================================================== */}
        {activeTab === 'quotes' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {quotes.length === 0 ? (
              <div className="card-prestige" style={{ textAlign: 'center', padding: '48px 20px', color: 'var(--text-secondary)' }}>
                Aucune demande de devis enregistrée pour le moment.
              </div>
            ) : (
              quotes.map((q) => (
                <div key={q.id} className="card-prestige admin-record-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px', marginBottom: '10px' }}>
                    <div>
                      <span className="gallery-cat-badge" style={{ marginBottom: '8px', display: 'inline-block' }}>
                        {q.serviceType}
                      </span>
                      <h3 style={{ fontSize: '17px', fontFamily: 'var(--font-heading)' }}>{q.name}</h3>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '15.5px', fontWeight: 800, color: 'var(--isol-blue)' }}>
                        {q.budgetRange || 'Sur étude'}
                      </div>
                      <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                        {q.surfaceArea ? `${q.surfaceArea} m² • ` : ''}{q.propertyType || 'Bien'}
                      </div>
                    </div>
                  </div>
                  <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginBottom: '14px', lineHeight: 1.55 }}>{q.projectDetails}</p>
                  <div className="admin-contact-links-row">
                    <a href={`tel:${q.phone}`} className="admin-quick-call">
                      <Phone size={14} /> {q.phone}
                    </a>
                    <a href={`mailto:${q.email}`} className="admin-quick-mail">
                      <Mail size={14} /> {q.email}
                    </a>
                    {(q.city || q.postalCode) && (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '12.5px', color: 'var(--text-secondary)' }}>
                        <MapPin size={14} /> {q.postalCode} {q.city}
                      </span>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* =============================================================== */}
        {/* TAB 3: CONTACT MESSAGES */}
        {/* =============================================================== */}
        {activeTab === 'contacts' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {contacts.length === 0 ? (
              <div className="card-prestige" style={{ textAlign: 'center', padding: '48px 20px', color: 'var(--text-secondary)' }}>
                Aucun message de contact reçu pour le moment.
              </div>
            ) : (
              contacts.map((c) => (
                <div key={c.id} className="card-prestige admin-record-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px', marginBottom: '10px' }}>
                    <div>
                      <span className="gallery-cat-badge" style={{ marginBottom: '6px', display: 'inline-block' }}>
                        {c.subject}
                      </span>
                      <h3 style={{ fontSize: '17px', fontFamily: 'var(--font-heading)' }}>{c.name}</h3>
                    </div>
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                      {new Date(c.createdAt).toLocaleDateString('fr-FR')}
                    </span>
                  </div>
                  <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginBottom: '14px', lineHeight: 1.6 }}>{c.message}</p>
                  <div className="admin-contact-links-row">
                    {c.phone && (
                      <a href={`tel:${c.phone}`} className="admin-quick-call">
                        <Phone size={14} /> {c.phone}
                      </a>
                    )}
                    <a href={`mailto:${c.email}`} className="admin-quick-mail">
                      <Mail size={14} /> {c.email}
                    </a>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </main>

      {/* ================================================================= */}
      {/* MOBILE NATIVE BOTTOM NAVIGATION BAR (<= 768px) */}
      {/* ================================================================= */}
      <nav className="admin-mobile-bottom-nav" aria-label="Navigation Admin Mobile">
        <button
          type="button"
          onClick={() => setActiveTab('gallery')}
          className={`admin-bottom-nav-item ${activeTab === 'gallery' ? 'active' : ''}`}
        >
          <ImageIcon size={20} />
          <span>Galerie</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setActiveTab('gallery');
            setMobileUploadOpen(true);
          }}
          className="admin-bottom-nav-fab"
          aria-label="Ajouter des photos"
        >
          <Plus size={24} />
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('quotes')}
          className={`admin-bottom-nav-item ${activeTab === 'quotes' ? 'active' : ''}`}
        >
          <div style={{ position: 'relative', display: 'inline-flex' }}>
            <FileText size={20} />
            {quotes.length > 0 && <span className="admin-nav-badge">{quotes.length}</span>}
          </div>
          <span>Devis</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('contacts')}
          className={`admin-bottom-nav-item ${activeTab === 'contacts' ? 'active' : ''}`}
        >
          <div style={{ position: 'relative', display: 'inline-flex' }}>
            <Mail size={20} />
            {contacts.length > 0 && <span className="admin-nav-badge">{contacts.length}</span>}
          </div>
          <span>Messages</span>
        </button>
      </nav>

      {/* ================================================================= */}
      {/* MOBILE SLIDE-UP UPLOAD BOTTOM SHEET */}
      {/* ================================================================= */}
      {mobileUploadOpen && (
        <div className="admin-sheet-overlay" onClick={() => setMobileUploadOpen(false)}>
          <div className="admin-sheet-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="admin-sheet-handle" />
            <div className="admin-sheet-header">
              <div>
                <h3 style={{ fontSize: '20px', fontFamily: 'var(--font-heading)' }}>
                  Ajouter des Photos
                </h3>
                <p style={{ fontSize: '12.5px', color: 'var(--text-secondary)' }}>
                  Publication instantanée dans votre galerie
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMobileUploadOpen(false)}
                className="service-modal-close"
                style={{ position: 'static' }}
                aria-label="Fermer"
              >
                <X size={18} />
              </button>
            </div>
            <div className="admin-sheet-body">{renderUploadForm()}</div>
          </div>
        </div>
      )}

      {/* Edit Photo Modal (Bottom Sheet on Mobile) */}
      {editingItem && (
        <div className="admin-sheet-overlay" onClick={() => setEditingItem(null)}>
          <div className="admin-sheet-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="admin-sheet-handle" />
            <div className="admin-sheet-header">
              <h3 style={{ fontSize: '20px', fontFamily: 'var(--font-heading)' }}>
                Modifier la Photo
              </h3>
              <button
                type="button"
                onClick={() => setEditingItem(null)}
                className="service-modal-close"
                style={{ position: 'static' }}
                aria-label="Fermer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="admin-sheet-body">
              <div style={{ width: '100%', height: '170px', borderRadius: '14px', overflow: 'hidden', marginBottom: '18px', border: 'var(--border-hairline)' }}>
                <img
                  src={resolveGalleryImageUrl(editingItem.imageUrl)}
                  alt={editingItem.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>

              <form onSubmit={handleSaveEdit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div>
                  <label className="admin-field-label">Titre</label>
                  <input
                    type="text"
                    required
                    value={editingItem.title}
                    onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                    className="form-prestige-input"
                  />
                </div>

                <div className="admin-form-two-col">
                  <div>
                    <label className="admin-field-label">Catégorie</label>
                    <select
                      value={editingItem.category}
                      onChange={(e) => setEditingItem({ ...editingItem, category: e.target.value })}
                      className="form-prestige-input"
                    >
                      {GALLERY_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="admin-field-label">Ville / Secteur</label>
                    <input
                      type="text"
                      value={editingItem.location}
                      onChange={(e) => setEditingItem({ ...editingItem, location: e.target.value })}
                      className="form-prestige-input"
                    />
                  </div>
                </div>

                <div>
                  <label className="admin-field-label">Description</label>
                  <textarea
                    rows={3}
                    value={editingItem.description}
                    onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                    className="form-prestige-input"
                  />
                </div>

                <label className="admin-featured-toggle">
                  <input
                    type="checkbox"
                    checked={editingItem.featured}
                    onChange={(e) => setEditingItem({ ...editingItem, featured: e.target.checked })}
                    style={{ accentColor: 'var(--isol-blue)', width: '18px', height: '18px' }}
                  />
                  <span style={{ fontSize: '13.5px', fontWeight: 700, color: 'var(--text-pure)' }}>
                    Afficher « À la une » (format large)
                  </span>
                </label>

                <div style={{ display: 'flex', gap: '10px', marginTop: '8px' }}>
                  <button
                    type="button"
                    onClick={() => setEditingItem(null)}
                    className="btn-brand-outline"
                    style={{ flex: 1, padding: '13px', fontSize: '12.5px' }}
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    disabled={editSaving}
                    className="btn-brand-primary"
                    style={{ flex: 1, padding: '13px', fontSize: '12.5px' }}
                  >
                    {editSaving ? 'Sauvegarde...' : 'Enregistrer'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className={`admin-toast ${toast.type}`}>
          {toast.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
          <span>{toast.text}</span>
        </div>
      )}
    </div>
  );
}
