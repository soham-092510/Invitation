import React from 'react';
import { RotateCcw } from 'lucide-react';
import {
  GoldenDiyaAccent,
  GoldPearlDivider,
  PalaceMandalaCorner,
  RoyalPalaceArchCrown,
} from './RoyalOrnaments';
import { HangingPearlGarland, IvoryRoseArrangement } from './FloralAssets';

interface ClosingSectionProps {
  residenceMarathi: string;
  familyLine: string;
  message: string;
  replayLabel: string;
  footerCreditPrefix: string;
  footerAuthorName: string;
  footerSubtext: string;
  onReplayOpening: () => void;
}

export const ClosingSection: React.FC<ClosingSectionProps> = ({
  residenceMarathi,
  familyLine,
  message,
  replayLabel,
  footerCreditPrefix,
  footerAuthorName,
  footerSubtext,
  onReplayOpening,
}) => {
  return (
    <footer className="closing-section">
      <div
        className="section-wrap"
        style={{ paddingTop: '1.25rem', paddingBottom: '2.5rem' }}
      >
        <div className="closing-arch-frame">
          <PalaceMandalaCorner position="bottom-left" size={78} />
          <PalaceMandalaCorner position="bottom-right" size={78} />

          <IvoryRoseArrangement
            variant="corner-bloom"
            className="animate-sway-gentle"
            style={{
              position: 'absolute',
              top: '-18px',
              left: '-14px',
              width: '126px',
              pointerEvents: 'none',
            }}
          />
          <IvoryRoseArrangement
            variant="corner-bloom"
            className="animate-sway-slow-alt"
            style={{
              position: 'absolute',
              top: '-18px',
              right: '-14px',
              width: '126px',
              transform: 'scaleX(-1)',
              pointerEvents: 'none',
            }}
          />

          <RoyalPalaceArchCrown />

          <div
            aria-hidden="true"
            style={{
              maxWidth: '520px',
              margin: '0 auto 0.65rem',
              opacity: 0.9,
            }}
          >
            <HangingPearlGarland />
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '1rem',
              marginBottom: '0.4rem',
            }}
          >
            <GoldenDiyaAccent size={42} />
            <h2
              lang="mr"
              className="hero-marathi-title"
              style={{ fontSize: 'clamp(2.5rem, 7.5vw, 3.8rem)' }}
            >
              {residenceMarathi}
            </h2>
            <GoldenDiyaAccent size={42} />
          </div>

          <p
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.05rem',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'var(--metallic-gold)',
              margin: '0 0 0.5rem',
            }}
          >
            {familyLine}
          </p>

          <GoldPearlDivider />
          <p className="closing-message">{message}</p>

          <button
            type="button"
            className="btn-royal-secondary"
            onClick={onReplayOpening}
          >
            <RotateCcw size={14} />
            <span>{replayLabel}</span>
          </button>
        </div>

        <div className="footer-bar">
          <p style={{ margin: '0 0 0.35rem' }}>
            {footerCreditPrefix}{' '}
            <span
              style={{
                color: 'var(--metallic-gold)',
                fontWeight: 600,
              }}
            >
              {footerAuthorName}
            </span>
          </p>
          <p style={{ margin: 0, fontSize: '0.76rem', opacity: 0.85 }}>
            {footerSubtext}
          </p>
        </div>
      </div>
    </footer>
  );
};
