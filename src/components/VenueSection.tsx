import React, { useState } from 'react';
import { Check, Copy, ExternalLink, MapPin } from 'lucide-react';
import { copyTextToClipboard, getGoogleMapsUrl } from '../utils/maps';
import {
  GoldPearlDivider,
  PalaceLanternIcon,
  PalaceMandalaCorner,
} from './RoyalOrnaments';
import { IvoryRoseArrangement } from './FloralAssets';
import { useScrollReveal } from '../utils/useScrollReveal';

interface VenueSectionProps {
  heading: string;
  name: string;
  address: string;
  mapsUrl: string;
  directionsLabel: string;
  copyAddressLabel: string;
  copiedLabel: string;
}

export const VenueSection: React.FC<VenueSectionProps> = ({
  heading,
  name,
  address,
  mapsUrl,
  directionsLabel,
  copyAddressLabel,
  copiedLabel,
}) => {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();
  const [copied, setCopied] = useState(false);

  const resolvedMapsUrl = getGoogleMapsUrl({ name, address, mapsUrl });

  const handleCopy = async () => {
    const textToCopy = mapsUrl.trim() ? mapsUrl.trim() : address;
    const ok = await copyTextToClipboard(textToCopy);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    }
  };

  return (
    <section
      id="venue"
      ref={ref}
      className={`section-wrap reveal-on-scroll ${
        isVisible ? 'reveal-on-scroll--visible' : ''
      }`}
    >
      <div className="venue-pavilion">
        <PalaceMandalaCorner position="top-left" size={74} />
        <PalaceMandalaCorner position="top-right" size={74} />

        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '0px',
            left: '28px',
            pointerEvents: 'none',
          }}
          className="animate-sway-gentle"
        >
          <PalaceLanternIcon size={34} />
        </div>
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '0px',
            right: '28px',
            pointerEvents: 'none',
          }}
          className="animate-sway-slow-alt"
        >
          <PalaceLanternIcon size={34} />
        </div>

        <IvoryRoseArrangement
          variant="corner-bloom"
          className="animate-sway-gentle"
          style={{
            position: 'absolute',
            bottom: '-12px',
            left: '-10px',
            width: '96px',
            transform: 'scaleY(-1)',
            pointerEvents: 'none',
          }}
        />
        <IvoryRoseArrangement
          variant="corner-bloom"
          className="animate-sway-slow-alt"
          style={{
            position: 'absolute',
            bottom: '-12px',
            right: '-10px',
            width: '96px',
            transform: 'scale(-1, -1)',
            pointerEvents: 'none',
          }}
        />

        <p className="section-eyebrow">Palace Entrance &amp; Directions</p>
        <h2 className="section-heading">{heading}</h2>
        <GoldPearlDivider compact />

        <div className="venue-grid">
          <a
            href={resolvedMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="venue-map-preview"
            aria-label="Open Google Maps directions for रामशेव"
            style={{ textDecoration: 'none' }}
          >
            <svg
              width="100%"
              height="100%"
              viewBox="0 0 600 220"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden="true"
            >
              <defs>
                <pattern
                  id="mapGrid"
                  width="36"
                  height="36"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 36 0 L 0 0 0 36"
                    fill="none"
                    stroke="rgba(198, 161, 91, 0.25)"
                    strokeWidth="1"
                  />
                </pattern>
                <radialGradient id="eveningGlow" cx="58%" cy="44%" r="48%">
                  <stop offset="0%" stopColor="rgba(232, 213, 163, 0.45)" />
                  <stop offset="100%" stopColor="rgba(232, 213, 163, 0)" />
                </radialGradient>
              </defs>
              <rect width="600" height="220" fill="url(#mapGrid)" />
              <rect width="600" height="220" fill="url(#eveningGlow)" />

              <path
                d="M -20 170 Q 150 130 300 155 T 620 90"
                fill="none"
                stroke="#ffffff"
                strokeWidth="14"
                strokeLinecap="round"
              />
              <path
                d="M 110 -10 Q 170 110 215 230"
                fill="none"
                stroke="#ffffff"
                strokeWidth="10"
              />
              <path
                d="M 410 -10 Q 380 110 445 230"
                fill="none"
                stroke="#ffffff"
                strokeWidth="9"
              />

              <path
                d="M 120 165 C 210 150 265 110 350 96"
                fill="none"
                stroke="#b08d45"
                strokeWidth="3"
                strokeLinecap="round"
                className="animate-route-dash"
              />

              <circle cx="120" cy="165" r="7" fill="#b08d45" stroke="#ffffff" strokeWidth="2.5" />

              <g transform="translate(350 96)">
                <circle r="26" fill="rgba(198, 161, 91, 0.3)" />
                <circle r="13" fill="#b08d45" stroke="#ffffff" strokeWidth="2.5" />
                <circle r="4.5" fill="#fffcf7" />
              </g>
            </svg>

            <div
              style={{
                position: 'absolute',
                bottom: '12px',
                right: '14px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                padding: '0.34rem 0.85rem',
                borderRadius: '999px',
                background: 'rgba(255,255,255,0.94)',
                border: '1px solid rgba(197, 164, 103, 0.5)',
                fontSize: '0.72rem',
                fontWeight: 600,
                color: 'var(--velvet-navy)',
              }}
            >
              <MapPin size={13} color="#c5a467" />
              <span>Tap to Open in Google Maps</span>
            </div>
          </a>

          <div>
            <h3 className="venue-name">{name}</h3>
            <p className="venue-address">{address}</p>

            <div className="venue-actions">
              <a
                href={resolvedMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-royal-primary"
              >
                <ExternalLink size={15} />
                <span>{directionsLabel}</span>
              </a>

              <button
                type="button"
                className="btn-royal-secondary"
                onClick={handleCopy}
              >
                {copied ? <Check size={15} color="#2c6e49" /> : <Copy size={15} />}
                <span>{copied ? copiedLabel : copyAddressLabel}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
