import React from 'react';
import { ChevronDown } from 'lucide-react';
import {
  GoldenDiyaAccent,
  GoldPearlDivider,
  PalaceMandalaCorner,
  RoyalPalaceArchCrown,
} from './RoyalOrnaments';
import { IvoryRoseArrangement } from './FloralAssets';

interface HeroSectionProps {
  eyebrow: string;
  leadText: string;
  residenceMarathi: string;
  familyLine: string;
  blessingText: string;
  scrollHint: string;
  onExploreClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  eyebrow,
  leadText,
  residenceMarathi,
  familyLine,
  blessingText,
  scrollHint,
  onExploreClick,
}) => {
  return (
    <section className="hero-section" aria-label="Housewarming Hero Invitation">
      <div className="hero-arch-card">
        <PalaceMandalaCorner position="bottom-left" size={82} />
        <PalaceMandalaCorner position="bottom-right" size={82} />

        {/* Elaborate white floral arrangements behind & in front of the golden arch */}
        <IvoryRoseArrangement
          variant="corner-bloom"
          className="animate-sway-gentle"
          style={{
            position: 'absolute',
            top: '-22px',
            left: '-18px',
            width: '138px',
            pointerEvents: 'none',
            zIndex: 2,
          }}
        />
        <IvoryRoseArrangement
          variant="corner-bloom"
          className="animate-sway-slow-alt"
          style={{
            position: 'absolute',
            top: '-22px',
            right: '-18px',
            width: '138px',
            transform: 'scaleX(-1)',
            pointerEvents: 'none',
            zIndex: 2,
          }}
        />

        <RoyalPalaceArchCrown />

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.65rem',
            marginBottom: '0.55rem',
          }}
        >
          <GoldenDiyaAccent size={34} />
          <span className="pearl-dot" />
          <GoldenDiyaAccent size={34} />
        </div>

        <p className="hero-eyebrow">{eyebrow}</p>
        <p className="hero-lead">{leadText}</p>

        <div className="hero-marathi-crest blur-reveal-text">
          <h1 className="hero-marathi-title" lang="mr">
            {residenceMarathi}
          </h1>
        </div>

        <p className="hero-residence">{familyLine}</p>

        <GoldPearlDivider />

        <p className="hero-blessing">{blessingText}</p>
      </div>

      <button
        type="button"
        onClick={onExploreClick}
        className="scroll-cue-btn animate-scroll-cue"
      >
        <span>{scrollHint}</span>
        <ChevronDown size={18} />
      </button>
    </section>
  );
};
