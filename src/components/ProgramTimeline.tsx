import React from 'react';
import { Calendar, Flame, Home, Sparkles, Utensils } from 'lucide-react';
import type { ProgramEvent } from '../config/invitationData';
import { GoldPearlDivider, PalaceMandalaCorner } from './RoyalOrnaments';
import { IvoryRoseArrangement } from './FloralAssets';
import { useScrollReveal } from '../utils/useScrollReveal';

interface ProgramTimelineProps {
  heading: string;
  dateHeading: string;
  events: ProgramEvent[];
}

function renderEventIcon(icon: ProgramEvent['icon']) {
  switch (icon) {
    case 'utensils':
      return <Utensils size={16} />;
    case 'flame':
      return <Flame size={16} />;
    case 'home':
      return <Home size={16} />;
    case 'sparkles':
    default:
      return <Sparkles size={16} />;
  }
}

export const ProgramTimeline: React.FC<ProgramTimelineProps> = ({
  heading,
  dateHeading,
  events,
}) => {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      id="program-timeline"
      ref={ref}
      className={`section-wrap reveal-on-scroll ${
        isVisible ? 'reveal-on-scroll--visible' : ''
      }`}
    >
      <div className="timeline-sanctuary">
        <PalaceMandalaCorner position="top-left" size={80} />
        <PalaceMandalaCorner position="top-right" size={80} />

        <IvoryRoseArrangement
          variant="orchid-spray"
          className="animate-sway-slow-alt"
          style={{
            position: 'absolute',
            bottom: '-10px',
            left: '-10px',
            width: '100px',
            pointerEvents: 'none',
            opacity: 0.85,
          }}
        />
        <IvoryRoseArrangement
          variant="orchid-spray"
          className="animate-sway-gentle"
          style={{
            position: 'absolute',
            bottom: '-10px',
            right: '-10px',
            width: '100px',
            transform: 'scaleX(-1)',
            pointerEvents: 'none',
            opacity: 0.85,
          }}
        />

        <p className="section-eyebrow">Auspicious Schedule</p>
        <h2 className="section-heading">{heading}</h2>
        <GoldPearlDivider compact />

        <div style={{ textAlign: 'center' }}>
          <div className="timeline-date-banner">
            <Calendar size={16} color="#b08d45" />
            <span>{dateHeading}</span>
          </div>
        </div>

        <div className="timeline-editorial">
          {events.map((event, idx) => {
            const isRight = idx % 2 === 1;
            return (
              <div
                key={event.id}
                className={`timeline-row ${isRight ? 'timeline-row--right' : ''}`}
              >
                <div className="timeline-node" aria-hidden="true">
                  {renderEventIcon(event.icon)}
                </div>
                <article className="timeline-medallion">
                  <div className="timeline-time">{event.dateLabel}</div>
                  <h3 className="timeline-title">{event.name}</h3>
                  {event.subtitle && (
                    <p className="timeline-subtitle">{event.subtitle}</p>
                  )}
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
