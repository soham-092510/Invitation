import React, { useEffect, useState } from 'react';
import { CameoFoliageHalo, EmbossedDoorFloral } from './FloralAssets';
import { GoldenDiyaAccent } from './RoyalOrnaments';

interface OpeningScreenProps {
  residenceMarathi: string;
  title: string;
  subtitle: string;
  tapPrompt: string;
  loadingLabel: string;
  isOpen: boolean;
  onOpen: () => void;
}

/**
 * Ivory & Antique Gold Double Palace Doors Opening Screen:
 * - Housewarming Invitation on a clean single line
 * - Separate, designful Marathi "रामशेव" centerpiece with golden diyas & filigree
 * - Centered oval ivory-and-gold cameo medallion ("Tap to Open") over the door seam
 */
export const OpeningScreen: React.FC<OpeningScreenProps> = ({
  residenceMarathi,
  title,
  subtitle,
  tapPrompt,
  loadingLabel,
  isOpen,
  onOpen,
}) => {
  const [assetsReady, setAssetsReady] = useState(false);
  const [isAnimatingOpen, setIsAnimatingOpen] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    let active = true;
    const waitFonts =
      typeof document !== 'undefined' && document.fonts?.ready
        ? document.fonts.ready
        : Promise.resolve();

    const minDelay = new Promise((resolve) => setTimeout(resolve, 420));

    Promise.all([waitFonts, minDelay]).then(() => {
      if (active) setAssetsReady(true);
    });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!isOpen) {
      setIsAnimatingOpen(false);
      setIsDismissed(false);
    }
  }, [isOpen]);

  const handleTriggerOpen = () => {
    if (!assetsReady || isAnimatingOpen) return;
    setIsAnimatingOpen(true);
    onOpen();
    window.setTimeout(() => {
      setIsDismissed(true);
    }, 1200);
  };

  if (isDismissed && isOpen) {
    return null;
  }

  return (
    <div
      className={`opening-overlay ${isAnimatingOpen ? 'opening-overlay--opening' : ''} ${
        isDismissed ? 'opening-overlay--done' : ''
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Housewarming Invitation Cover"
    >
      {/* Left & Right Sculpted Ivory Palace Doors */}
      <div className="palace-door palace-door--left" aria-hidden="true">
        <div className="palace-door-seam palace-door-seam--left" />
        <EmbossedDoorFloral
          corner="top-left"
          className="door-floral door-floral--tl animate-sway-gentle"
        />
        <EmbossedDoorFloral
          corner="bottom-left"
          className="door-floral door-floral--bl animate-sway-slow"
        />
      </div>

      <div className="palace-door palace-door--right" aria-hidden="true">
        <div className="palace-door-seam palace-door-seam--right" />
        <EmbossedDoorFloral
          corner="top-right"
          className="door-floral door-floral--tr animate-sway-slow-alt"
        />
        <EmbossedDoorFloral
          corner="bottom-right"
          className="door-floral door-floral--br animate-sway-gentle"
        />
      </div>

      {/* Centered Vertical Stage preventing overlap on any screen */}
      <div className="opening-door-stage">
        <div className="opening-door-header">
          <h2 className="opening-door-title">{title}</h2>
          <p className="opening-door-subtitle">{subtitle}</p>

          <div className="opening-marathi-crest">
            <span className="opening-marathi-wing" aria-hidden="true" />
            <GoldenDiyaAccent size={28} />
            <div className="opening-marathi-name" lang="mr">
              {residenceMarathi}
            </div>
            <GoldenDiyaAccent size={28} />
            <span className="opening-marathi-wing opening-marathi-wing--right" aria-hidden="true" />
          </div>
        </div>

        {/* Centered Oval Cameo Medallion ("Tap to Open") */}
        <div className="cameo-center-wrap">
          <CameoFoliageHalo className="cameo-foliage-halo" />

          <button
            type="button"
            className="cameo-oval-btn"
            onClick={handleTriggerOpen}
            disabled={!assetsReady}
            aria-label={assetsReady ? tapPrompt : loadingLabel}
          >
            <span className="cameo-inner-ring">
              <svg width="40" height="18" viewBox="0 0 40 18" fill="none" aria-hidden="true">
                <path
                  d="M20 14C20 8 24 4 30 3M20 14C20 8 16 4 10 3M20 15V2"
                  stroke="#b08d45"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
                <circle cx="20" cy="2.5" r="1.8" fill="#c6a15b" />
              </svg>

              <span className="cameo-tap-text">
                {assetsReady ? 'Tap to\nOpen' : 'Loading…'}
              </span>

              <svg
                width="40"
                height="18"
                viewBox="0 0 40 18"
                fill="none"
                aria-hidden="true"
                style={{ transform: 'scaleY(-1)' }}
              >
                <path
                  d="M20 14C20 8 24 4 30 3M20 14C20 8 16 4 10 3M20 15V2"
                  stroke="#b08d45"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
                <circle cx="20" cy="2.5" r="1.8" fill="#c6a15b" />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
