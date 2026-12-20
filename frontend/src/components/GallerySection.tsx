'use client';

import React, { useState, useEffect, useCallback } from 'react';
import {
  MapPin,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  Star,
  ArrowRight,
  Camera,
} from 'lucide-react';
import {
  API_BASE_URL,
  FALLBACK_GALLERY_ITEMS,
  GALLERY_CATEGORIES,
  GalleryItem,
  resolveGalleryImageUrl,
} from '@/lib/galleryApi';

export default function GallerySection() {
  const [items, setItems] = useState<GalleryItem[]>(FALLBACK_GALLERY_ITEMS);
  const [activeCategory, setActiveCategory] = useState<string>('Tous');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function loadGallery() {
      try {
        const res = await fetch(`${API_BASE_URL}/gallery`, { cache: 'no-store' });
        if (!res.ok) throw new Error('Failed to load gallery');
        const data = await res.json();
        if (active && Array.isArray(data) && data.length > 0) {
          setItems(data);
        }
      } catch {
        // Keep seeded fallback items seamlessly if backend is unreachable
      } finally {
        if (active) setLoading(false);
      }
    }
    loadGallery();
    return () => {
      active = false;
    };
  }, []);

  const categories = ['Tous', ...GALLERY_CATEGORIES.filter((c) => items.some((i) => i.category === c))];
  const filteredItems =
    activeCategory === 'Tous'
      ? items
      : items.filter((item) => item.category === activeCategory);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return prev === 0 ? filteredItems.length - 1 : prev - 1;
    });
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return prev === filteredItems.length - 1 ? 0 : prev + 1;
    });
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activePhoto =
    lightboxIndex !== null && filteredItems[lightboxIndex]
      ? filteredItems[lightboxIndex]
      : null;

  return (
    <section id="galerie" className="section">
      <div className="container">
        <div className="section-header-editorial">
          <div className="lp-eyebrow">
            <span className="lp-eyebrow-dot" />
            <span>GALERIE DE RÉALISATIONS</span>
          </div>
          <h2 className="lp-title">
            Nos Chantiers d&apos;Exception <br />
            <span className="brand-gradient">en Images</span>
          </h2>
          <p className="lp-subtitle">
            Parcourez nos réalisations récentes en isolation ITE, ravalement de façade, maçonnerie et rénovation intérieure
            dans le Haut-Rhin et la région frontalière de Bâle.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="gallery-filters-bar">
          {categories.map((cat) => {
            const count =
              cat === 'Tous'
                ? items.length
                : items.filter((i) => i.category === cat).length;
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`gallery-filter-pill ${isActive ? 'active' : ''}`}
              >
                <span>{cat}</span>
                <span className="gallery-filter-count">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        {loading && items.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-secondary)' }}>
            Chargement de la galerie...
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="card-prestige" style={{ textAlign: 'center', padding: '56px 24px' }}>
            <Camera size={36} color="var(--isol-blue)" style={{ marginBottom: '12px' }} />
            <p style={{ color: 'var(--text-secondary)' }}>
              Aucune photo disponible dans cette catégorie pour le moment.
            </p>
          </div>
        ) : (
          <div className="gallery-masonry-grid">
            {filteredItems.map((photo, idx) => (
              <article
                key={photo.id}
                onClick={() => openLightbox(idx)}
                className={`gallery-photo-card ${photo.featured && activeCategory === 'Tous' ? 'featured' : ''}`}
              >
                <img
                  src={resolveGalleryImageUrl(photo.imageUrl)}
                  alt={photo.title}
                  className="gallery-photo-img"
                  loading="lazy"
                />
                <div className="gallery-photo-overlay" />

                {/* Top Badges */}
                <div className="gallery-photo-top">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    <span className="gallery-cat-badge">{photo.category}</span>
                    {photo.featured && (
                      <span className="gallery-featured-badge">
                        <Star size={11} fill="#ffffff" />
                        <span>À la une</span>
                      </span>
                    )}
                  </div>
                  <span className="gallery-expand-btn" aria-hidden="true">
                    <Maximize2 size={15} />
                  </span>
                </div>

                {/* Bottom Caption */}
                <div className="gallery-photo-caption">
                  <div className="gallery-photo-location">
                    <MapPin size={13} color="#4ade80" />
                    <span>{photo.location}</span>
                  </div>
                  <h3 className="gallery-photo-title">{photo.title}</h3>
                  {photo.description && (
                    <p className="gallery-photo-desc">{photo.description}</p>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Full-Screen Cinematic Lightbox */}
        {activePhoto && lightboxIndex !== null && (
          <div className="gallery-lightbox-overlay" onClick={closeLightbox}>
            <div className="gallery-lightbox-shell" onClick={(e) => e.stopPropagation()}>
              {/* Top Controls */}
              <div className="gallery-lightbox-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                  <span className="gallery-cat-badge">{activePhoto.category}</span>
                  <span className="gallery-lightbox-counter">
                    {lightboxIndex + 1} / {filteredItems.length}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={closeLightbox}
                  className="gallery-lightbox-icon-btn"
                  aria-label="Fermer l’aperçu"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Image Stage with Prev/Next */}
              <div className="gallery-lightbox-stage">
                {filteredItems.length > 1 && (
                  <button
                    type="button"
                    onClick={showPrev}
                    className="gallery-lightbox-nav prev"
                    aria-label="Photo précédente"
                  >
                    <ChevronLeft size={24} />
                  </button>
                )}

                <img
                  src={resolveGalleryImageUrl(activePhoto.imageUrl)}
                  alt={activePhoto.title}
                  className="gallery-lightbox-image"
                />

                {filteredItems.length > 1 && (
                  <button
                    type="button"
                    onClick={showNext}
                    className="gallery-lightbox-nav next"
                    aria-label="Photo suivante"
                  >
                    <ChevronRight size={24} />
                  </button>
                )}
              </div>

              {/* Footer Details */}
              <div className="gallery-lightbox-footer">
                <div>
                  <div className="gallery-photo-location" style={{ marginBottom: '6px' }}>
                    <MapPin size={14} color="#4ade80" />
                    <span>{activePhoto.location}</span>
                  </div>
                  <h3 style={{ fontSize: '22px', color: '#ffffff', marginBottom: '6px', fontFamily: 'var(--font-heading)' }}>
                    {activePhoto.title}
                  </h3>
                  {activePhoto.description && (
                    <p style={{ fontSize: '14px', color: 'rgba(241,245,249,0.78)', maxWidth: '680px', lineHeight: 1.6 }}>
                      {activePhoto.description}
                    </p>
                  )}
                </div>

                <a
                  href="#estimation"
                  onClick={closeLightbox}
                  className="btn-brand-primary"
                  style={{ padding: '12px 24px', fontSize: '12px', flexShrink: 0 }}
                >
                  <span>Projet similaire</span>
                  <ArrowRight size={14} />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

