import React from 'react';
import { Calendar, Flame, Home, Sparkles, Utensils } from 'lucide-react';
import type { ProgramEvent } from '../config/invitationData';
import { GoldPearlDivider } from './RoyalOrnaments';
import { useScrollReveal } from '../utils/useScrollReveal';

interface ProgramTimelineProps {
  heading: string;
  dateHeading: string;
  events: ProgramEvent[];
}

function renderEventIcon(icon: ProgramEvent['icon']) {
  switch (icon) {
    case 'utensils':
      return <Utensils size={15} />;
    case 'flame':
      return <Flame size={15} />;
    case 'home':
      return <Home size={15} />;
    case 'sparkles':
    default:
      return <Sparkles size={15} />;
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
        <p className="section-eyebrow">Auspicious Schedule</p>
        <h2 className="section-heading">{heading}</h2>
        <GoldPearlDivider compact />

        <div style={{ textAlign: 'center' }}>
          <div className="timeline-date-banner">
            <Calendar size={15} color="#b08d45" />
            <span>{dateHeading}</span>
          </div>
        </div>

        <div className="timeline-editorial">
          {events.map((event) => (
            <div key={event.id} className="timeline-row">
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
          ))}
        </div>
      </div>
    </section>
  );
};
