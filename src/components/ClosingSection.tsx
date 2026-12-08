import React from 'react';
import { RotateCcw } from 'lucide-react';
import { GoldenDiyaAccent, GoldPearlDivider } from './RoyalOrnaments';
import { HangingPearlGarland } from './FloralAssets';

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
        aria-hidden="true"
        style={{
          maxWidth: '340px',
          margin: '0 auto 0.5rem',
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
          gap: '0.85rem',
          marginBottom: '0.35rem',
        }}
      >
        <GoldenDiyaAccent size={36} />
        <h2
          lang="mr"
          className="hero-marathi-title"
          style={{ fontSize: '2.65rem' }}
        >
          {residenceMarathi}
        </h2>
        <GoldenDiyaAccent size={36} />
      </div>

      <p
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: '0.96rem',
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: 'var(--metallic-gold)',
          margin: '0 0 0.4rem',
        }}
      >
        {familyLine}
      </p>

      <GoldPearlDivider compact />
      <p className="closing-message">{message}</p>

      <button
        type="button"
        className="btn-royal-secondary"
        onClick={onReplayOpening}
        style={{ maxWidth: '220px', margin: '0 auto' }}
      >
        <RotateCcw size={14} />
        <span>{replayLabel}</span>
      </button>

      <div className="footer-bar">
        <p style={{ margin: '0 0 0.3rem' }}>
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
        <p style={{ margin: 0, fontSize: '0.74rem', opacity: 0.85 }}>
          {footerSubtext}
        </p>
      </div>
    </footer>
  );
};
