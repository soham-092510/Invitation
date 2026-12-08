import React from 'react';
import { ChevronDown } from 'lucide-react';
import {
  GoldenDiyaAccent,
  GoldPearlDivider,
  RoyalPalaceArchCrown,
} from './RoyalOrnaments';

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
        <RoyalPalaceArchCrown />

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.65rem',
            marginBottom: '0.5rem',
          }}
        >
          <GoldenDiyaAccent size={32} />
          <span className="pearl-dot" />
          <GoldenDiyaAccent size={32} />
        </div>

        <p className="hero-eyebrow">{eyebrow}</p>
        <p className="hero-lead">{leadText}</p>

        <div className="hero-marathi-crest blur-reveal-text">
          <h1 className="hero-marathi-title" lang="mr">
            {residenceMarathi}
          </h1>
        </div>

        <p className="hero-residence">{familyLine}</p>

        <GoldPearlDivider compact />

        <p className="hero-blessing">{blessingText}</p>
      </div>

      <button
        type="button"
        onClick={onExploreClick}
        className="scroll-cue-btn animate-scroll-cue"
      >
        <span>{scrollHint}</span>
        <ChevronDown size={16} />
      </button>
    </section>
  );
};
