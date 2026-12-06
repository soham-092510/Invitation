import React, { useEffect, useMemo, useState } from 'react';
import type { CountdownTarget } from '../config/invitationData';
import {
  calculateTimeRemaining,
  getTargetTimestampInTimezone,
  padTwoDigits,
} from '../utils/countdown';
import { GoldPearlDivider, PalaceMandalaCorner } from './RoyalOrnaments';
import { IvoryRoseArrangement } from './FloralAssets';
import { useScrollReveal } from '../utils/useScrollReveal';

interface CountdownProps {
  heading: string;
  timezone: string;
  targets: CountdownTarget[];
  startedTitle: string;
  startedMessage: string;
}

export const Countdown: React.FC<CountdownProps> = ({
  heading,
  timezone,
  targets,
  startedTitle,
  startedMessage,
}) => {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  const targetTimestamps = useMemo(
    () =>
      targets.map((t) => ({
        ...t,
        targetMs: getTargetTimestampInTimezone(t.eventDate, t.eventTime, timezone),
      })),
    [targets, timezone]
  );

  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <section
      id="countdown"
      ref={ref}
      className={`section-wrap reveal-on-scroll ${
        isVisible ? 'reveal-on-scroll--visible' : ''
      }`}
    >
      <div className="countdown-pavilion">
        <PalaceMandalaCorner position="top-left" size={72} />
        <PalaceMandalaCorner position="top-right" size={72} />

        <IvoryRoseArrangement
          variant="corner-bloom"
          className="animate-sway-slow"
          style={{
            position: 'absolute',
            bottom: '-10px',
            left: '-8px',
            width: '86px',
            transform: 'scaleY(-1)',
            pointerEvents: 'none',
          }}
        />
        <IvoryRoseArrangement
          variant="corner-bloom"
          className="animate-sway-gentle"
          style={{
            position: 'absolute',
            bottom: '-10px',
            right: '-8px',
            width: '86px',
            transform: 'scale(-1, -1)',
            pointerEvents: 'none',
          }}
        />

        <p className="section-eyebrow">Until We Gather</p>
        <h2 className="section-heading">{heading}</h2>
        <GoldPearlDivider compact />

        {targetTimestamps.map((target) => {
          const remaining = calculateTimeRemaining(target.targetMs, nowMs);
          const units = [
            { label: 'Days', value: padTwoDigits(remaining.days) },
            { label: 'Hours', value: padTwoDigits(remaining.hours) },
            { label: 'Minutes', value: padTwoDigits(remaining.minutes) },
            { label: 'Seconds', value: padTwoDigits(remaining.seconds) },
          ];

          return (
            <div key={target.id} className="countdown-day-block">
              <h3 className="countdown-day-title">{target.label}</h3>
              <p className="countdown-day-sub">{target.subtitle}</p>

              {remaining.isExpired ? (
                <div style={{ textAlign: 'center', padding: '0.75rem 0' }}>
                  <h4
                    style={{
                      fontFamily: 'var(--font-display)',
                      color: 'var(--ink-primary)',
                      margin: '0 0 0.35rem',
                    }}
                  >
                    {startedTitle}
                  </h4>
                  <p style={{ color: 'var(--ink-secondary)', margin: 0 }}>
                    {startedMessage}
                  </p>
                </div>
              ) : (
                <div
                  className="countdown-grid"
                  role="timer"
                  aria-live="off"
                  aria-label={`Countdown to ${target.label}`}
                >
                  {units.map((unit) => (
                    <div key={unit.label} className="countdown-niche">
                      <div className="countdown-value">{unit.value}</div>
                      <div className="countdown-label">{unit.label}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
