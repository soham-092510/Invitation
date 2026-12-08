import React from 'react';
import { Gift } from 'lucide-react';
import { GoldPearlDivider } from './RoyalOrnaments';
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
        <div className="gifts-emblem-ring" aria-hidden="true">
          <Gift size={22} color="#b08d45" />
        </div>
        <h2 className="section-heading">{heading}</h2>
        <GoldPearlDivider compact />
        <p className="gifts-text">{message}</p>
      </div>
    </section>
  );
};
