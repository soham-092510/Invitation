import React from 'react';
import { Gift } from 'lucide-react';
import { GoldPearlDivider, PalaceMandalaCorner } from './RoyalOrnaments';
import { IvoryRoseArrangement } from './FloralAssets';
import { useScrollReveal } from '../utils/useScrollReveal';

interface GiftsSectionProps {
  heading: string;
  message: string;
}

export const GiftsSection: React.FC<GiftsSectionProps> = ({
  heading,
  message,
}) => {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      id="gifts"
      ref={ref}
      className={`section-wrap reveal-on-scroll ${
        isVisible ? 'reveal-on-scroll--visible' : ''
      }`}
    >
      <div className="gifts-vignette">
        <PalaceMandalaCorner position="top-left" size={68} />
        <PalaceMandalaCorner position="top-right" size={68} />

        <IvoryRoseArrangement
          variant="orchid-spray"
          className="animate-sway-slow"
          style={{
            position: 'absolute',
            bottom: '-8px',
            left: '-6px',
            width: '78px',
            pointerEvents: 'none',
            opacity: 0.82,
          }}
        />
        <IvoryRoseArrangement
          variant="orchid-spray"
          className="animate-sway-gentle"
          style={{
            position: 'absolute',
            bottom: '-8px',
            right: '-6px',
            width: '78px',
            transform: 'scaleX(-1)',
            pointerEvents: 'none',
            opacity: 0.82,
          }}
        />

        <div className="gifts-emblem-ring" aria-hidden="true">
          <Gift size={24} color="#b08d45" />
        </div>
        <h2 className="section-heading">{heading}</h2>
        <GoldPearlDivider compact />
        <p className="gifts-text">{message}</p>
      </div>
    </section>
  );
};
