import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { PhotoMoment } from '../config/invitationData';
import { GoldPearlDivider, PalaceMandalaCorner } from './RoyalOrnaments';
import { IvoryRoseArrangement } from './FloralAssets';
import { useScrollReveal } from '../utils/useScrollReveal';

interface PhotoGallerySectionProps {
  photos: PhotoMoment[];
}

export const PhotoGallerySection: React.FC<PhotoGallerySectionProps> = ({
  photos,
}) => {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();
  const [activeIndex, setActiveIndex] = useState(0);

  if (photos.length === 0) return null;

  const current = photos[activeIndex % photos.length];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % photos.length);
  };

  return (
    <section
      id="gallery"
      ref={ref}
      className={`section-wrap reveal-on-scroll ${
        isVisible ? 'reveal-on-scroll--visible' : ''
      }`}
    >
      <div className="venue-pavilion" style={{ textAlign: 'center' }}>
        <PalaceMandalaCorner position="top-left" size={72} />
        <PalaceMandalaCorner position="top-right" size={72} />
        <IvoryRoseArrangement
          variant="corner-bloom"
          className="animate-sway-gentle"
          style={{
            position: 'absolute',
            bottom: '-10px',
            left: '-10px',
            width: '88px',
            transform: 'scaleY(-1)',
            pointerEvents: 'none',
          }}
        />
        <IvoryRoseArrangement
          variant="corner-bloom"
          className="animate-sway-slow-alt"
          style={{
            position: 'absolute',
            bottom: '-10px',
            right: '-10px',
            width: '88px',
            transform: 'scale(-1, -1)',
            pointerEvents: 'none',
          }}
        />

        <p className="section-eyebrow">Our New Home</p>
        <h2 className="section-heading">Home Gallery</h2>
        <GoldPearlDivider compact />

        <div
          style={{
            position: 'relative',
            maxWidth: '420px',
            margin: '1.25rem auto 0',
            borderRadius: '20px',
            overflow: 'hidden',
            border: '1px solid var(--border-gold-strong)',
          }}
        >
          <img
            src={current.src}
            alt={current.caption || 'New home preview'}
            loading="lazy"
            style={{ width: '100%', height: '320px', objectFit: 'cover' }}
          />
          {photos.length > 1 && (
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '0.65rem 0.9rem',
                background: 'linear-gradient(135deg, #c6a15b, #b08d45)',
                color: '#ffffff',
                alignItems: 'center',
              }}
            >
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous photo"
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#ffffff',
                  cursor: 'pointer',
                }}
              >
                <ChevronLeft size={18} />
              </button>
              <span style={{ fontSize: '0.84rem' }}>{current.caption}</span>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next photo"
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#ffffff',
                  cursor: 'pointer',
                }}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
