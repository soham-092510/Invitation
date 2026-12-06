import React from 'react';
import {
  GoldPearlDivider,
  HouseCrestIcon,
  PalaceMandalaCorner,
} from './RoyalOrnaments';
import { IvoryRoseArrangement } from './FloralAssets';
import { useScrollReveal } from '../utils/useScrollReveal';

interface InvitationSectionProps {
  heading: string;
  message: string;
}

export const InvitationSection: React.FC<InvitationSectionProps> = ({
  heading,
  message,
}) => {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      id="opening-invitation"
      ref={ref}
      className={`section-wrap reveal-on-scroll ${
        isVisible ? 'reveal-on-scroll--visible' : ''
      }`}
    >
      <div className="royal-scroll-composition">
        <div className="royal-scroll-finial royal-scroll-finial--top" aria-hidden="true" />
        <div className="royal-scroll-finial royal-scroll-finial--bottom" aria-hidden="true" />
        <PalaceMandalaCorner position="top-right" size={72} />
        <PalaceMandalaCorner position="bottom-left" size={72} />

        <IvoryRoseArrangement
          variant="orchid-spray"
          className="animate-sway-slow"
          style={{
            position: 'absolute',
            top: '10px',
            left: '6px',
            width: '96px',
            pointerEvents: 'none',
            opacity: 0.9,
          }}
        />
        <IvoryRoseArrangement
          variant="orchid-spray"
          className="animate-sway-gentle"
          style={{
            position: 'absolute',
            bottom: '10px',
            right: '6px',
            width: '96px',
            transform: 'scale(-1, -1)',
            pointerEvents: 'none',
            opacity: 0.9,
          }}
        />

        <HouseCrestIcon />
        <h2 className="section-heading">{heading}</h2>
        <GoldPearlDivider compact />
        <p className="invitation-message-text">{message}</p>
      </div>
    </section>
  );
};
