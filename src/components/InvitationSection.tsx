import React from 'react';
import { GoldPearlDivider, HouseCrestIcon } from './RoyalOrnaments';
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
        <HouseCrestIcon />
        <h2 className="section-heading" style={{ fontSize: '1.65rem' }}>
          {heading}
        </h2>
        <GoldPearlDivider compact />
        <p className="invitation-message-text">{message}</p>
      </div>
    </section>
  );
};
