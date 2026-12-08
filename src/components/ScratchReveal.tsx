import React, { useCallback, useEffect, useRef, useState } from 'react';
import { CalendarPlus, Sparkles } from 'lucide-react';
import { GoldPearlDivider, PalaceMandalaCorner } from './RoyalOrnaments';
import { IvoryRoseArrangement } from './FloralAssets';
import { downloadCalendarInvite } from '../utils/calendar';
import { useScrollReveal } from '../utils/useScrollReveal';

interface ScratchRevealProps {
  heading: string;
  instruction: string;
  foilTitle: string;
  foilSubtitle: string;
  revealedBadge: string;
  saveTheDateLabel: string;
  formattedDate: string;
  formattedDay: string;
  formattedTime: string;
  residence: string;
  venueAddress: string;
  eventDate: string;
  eventTime: string;
  timezone: string;
}

const CONFETTI_PIECES = [
  { tx: '-110px', ty: '-85px', rot: '-160deg', color: '#c6a15b' },
  { tx: '-75px', ty: '-115px', rot: '140deg', color: '#e8d5a3' },
  { tx: '-35px', ty: '-125px', rot: '-90deg', color: '#ffffff' },
  { tx: '25px', ty: '-130px', rot: '120deg', color: '#f5ebd4' },
  { tx: '75px', ty: '-110px', rot: '190deg', color: '#b08d45' },
  { tx: '115px', ty: '-80px', rot: '-140deg', color: '#e8d5a3' },
  { tx: '-120px', ty: '20px', rot: '110deg', color: '#f5ebd4' },
  { tx: '120px', ty: '25px', rot: '-120deg', color: '#c6a15b' },
  { tx: '-85px', ty: '85px', rot: '150deg', color: '#e8d5a3' },
  { tx: '88px', ty: '82px', rot: '-160deg', color: '#ffffff' },
];

/**
 * Draws a symmetric luxury heart silhouette inside (width x height)
 * matching Image 3's Golden Heart scratch-off foil.
 */
function traceHeartPath(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number
) {
  const cx = width / 2;
  const topY = height * 0.28;
  const bottomY = height * 0.91;
  const w = width * 0.45;

  ctx.beginPath();
  ctx.moveTo(cx, topY);
  ctx.bezierCurveTo(
    cx - w * 0.35,
    height * 0.04,
    cx - w,
    height * 0.1,
    cx - w,
    height * 0.38
  );
  ctx.bezierCurveTo(
    cx - w,
    height * 0.62,
    cx - w * 0.42,
    height * 0.77,
    cx,
    bottomY
  );
  ctx.bezierCurveTo(
    cx + w * 0.42,
    height * 0.77,
    cx + w,
    height * 0.62,
    cx + w,
    height * 0.38
  );
  ctx.bezierCurveTo(
    cx + w,
    height * 0.1,
    cx + w * 0.35,
    height * 0.04,
    cx,
    topY
  );
  ctx.closePath();
}

export const ScratchReveal: React.FC<ScratchRevealProps> = ({
  heading,
  instruction,
  revealedBadge,
  saveTheDateLabel,
  formattedDate,
  formattedDay,
  formattedTime,
  residence,
  venueAddress,
  eventDate,
  eventTime,
  timezone,
}) => {
  const { ref: sectionRef, isVisible } = useScrollReveal<HTMLElement>();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const strokeCountRef = useRef(0);
  const initialHeartPixelsRef = useRef(0);
  const [isRevealed, setIsRevealed] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [progressPct, setProgressPct] = useState(0);

  const paintHeartFoil = useCallback(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage || isRevealed) return;

    const rect = stage.getBoundingClientRect();
    const width = Math.max(240, Math.floor(rect.width));
    const height = Math.max(220, Math.floor(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, width, height);

    traceHeartPath(ctx, width, height);
    ctx.save();
    ctx.clip();

    // Luminous antique & champagne gold foil gradient inside heart
    const grad = ctx.createRadialGradient(
      width * 0.38,
      height * 0.34,
      12,
      width * 0.5,
      height * 0.5,
      width * 0.58
    );
    grad.addColorStop(0, '#fff7dc');
    grad.addColorStop(0.28, '#e8d5a3');
    grad.addColorStop(0.68, '#c6a15b');
    grad.addColorStop(1, '#9e7a37');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Metallic glitter & pearl-white sparkles dusted across the gold heart
    for (let i = 0; i < 340; i++) {
      const sx = ((i * 73) % 997) / 997 * width;
      const sy = ((i * 137) % 991) / 991 * height;
      const r = (i % 5 === 0 ? 2.1 : 1.05);
      ctx.fillStyle =
        i % 3 === 0
          ? 'rgba(255, 255, 255, 0.78)'
          : i % 2 === 0
          ? 'rgba(245, 235, 212, 0.65)'
          : 'rgba(138, 102, 38, 0.32)';
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();

    // Subtle crisp gold rim around heart
    traceHeartPath(ctx, width, height);
    ctx.strokeStyle = '#b08d45';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    ctx.restore();

    // Count initial opaque heart pixels for accurate % completion
    const img = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let opaque = 0;
    for (let i = 3; i < img.length; i += 64) {
      if (img[i] > 128) opaque += 1;
    }
    initialHeartPixelsRef.current = Math.max(1, opaque);
  }, [isRevealed]);

  useEffect(() => {
    paintHeartFoil();
    const handleResize = () => {
      if (!isRevealed) paintHeartFoil();
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [paintHeartFoil, isRevealed]);

  const measureScratchedFraction = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return 0;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return 0;

    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let remainingOpaque = 0;
    for (let i = 3; i < data.length; i += 64) {
      if (data[i] > 128) remainingOpaque += 1;
    }
    const initial = initialHeartPixelsRef.current || 1;
    const clearedRatio = Math.max(0, 1 - remainingOpaque / initial);
    return clearedRatio;
  }, []);

  const triggerFullReveal = useCallback(() => {
    setIsRevealed(true);
    setProgressPct(100);
    setShowConfetti(true);
  }, []);

  const getLocalPoint = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    return {
      x: clientX - rect.left,
      y: clientY - rect.top,
    };
  };

  const scratchSegment = (
    from: { x: number; y: number },
    to: { x: number; y: number }
  ) => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealed) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const dpr = canvas.width / Math.max(1, canvas.getBoundingClientRect().width);
    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 42;

    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(to.x, to.y, 21, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    strokeCountRef.current += 1;
    if (strokeCountRef.current % 5 === 0) {
      const fraction = measureScratchedFraction();
      const pct = Math.min(100, Math.round(fraction * 100));
      setProgressPct(pct);
      if (fraction >= 0.42) {
        triggerFullReveal();
      }
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (isRevealed) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    const pt = getLocalPoint(e.clientX, e.clientY);
    if (pt) {
      lastPointRef.current = pt;
      scratchSegment(pt, pt);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || isRevealed) return;
    const pt = getLocalPoint(e.clientX, e.clientY);
    if (!pt) return;
    const prev = lastPointRef.current ?? pt;
    scratchSegment(prev, pt);
    lastPointRef.current = pt;
  };

  const handlePointerUp = () => {
    isDrawingRef.current = false;
    lastPointRef.current = null;
  };

  return (
    <section
      id="scratch-reveal"
      ref={sectionRef}
      className={`section-wrap reveal-on-scroll ${
        isVisible ? 'reveal-on-scroll--visible' : ''
      }`}
    >
      <div className="scratch-sanctuary">
        <PalaceMandalaCorner position="top-left" size={70} />
        <PalaceMandalaCorner position="bottom-right" size={70} />

        <IvoryRoseArrangement
          variant="corner-bloom"
          className="animate-sway-slow-alt"
          style={{
            position: 'absolute',
            top: '-10px',
            right: '-8px',
            width: '104px',
            transform: 'scaleX(-1)',
            pointerEvents: 'none',
          }}
        />
        <IvoryRoseArrangement
          variant="corner-bloom"
          className="animate-sway-gentle"
          style={{
            position: 'absolute',
            bottom: '-10px',
            left: '-8px',
            width: '96px',
            transform: 'scaleY(-1)',
            pointerEvents: 'none',
          }}
        />

        <p className="section-eyebrow">Interactive Keepsake</p>
        <h2 className="scratch-heading-cursive">{heading}</h2>
        <GoldPearlDivider compact />

        {/* Golden Heart Scratch Area (Image 3 structure in White & Gold) */}
        <div className="scratch-heart-stage" ref={stageRef}>
          <div className="scratch-heart-underlay">
            <Sparkles size={18} color="#b08d45" />
            <div className="scratch-badge">{revealedBadge}</div>
            <div className="scratch-date">{formattedDate}</div>
            <div className="scratch-meta">{formattedDay}</div>
            <div className="scratch-meta" style={{ color: 'var(--metallic-gold)' }}>
              {formattedTime}
            </div>
          </div>

          <canvas
            ref={canvasRef}
            className={`scratch-canvas ${
              isRevealed ? 'scratch-canvas--cleared' : ''
            }`}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            aria-label="Scratch off the golden heart seal to reveal the housewarming dates"
          />

          {showConfetti &&
            CONFETTI_PIECES.map((piece, idx) => (
              <span
                key={idx}
                className="confetti-piece"
                aria-hidden="true"
                style={
                  {
                    backgroundColor: piece.color,
                    '--tx': piece.tx,
                    '--ty': piece.ty,
                    '--rot': piece.rot,
                  } as React.CSSProperties
                }
              />
            ))}
        </div>

        {/* Save the Date Pill cleanly below the Golden Heart */}
        <div className="scratch-save-below">
          <button
            type="button"
            className="scratch-save-pill"
            onClick={() =>
              downloadCalendarInvite({
                title: `${residence} — Housewarming Ceremony`,
                description: `Join us for the Housewarming Ceremony of ${residence}.`,
                location: venueAddress,
                eventDate,
                eventTime,
                timezone,
              })
            }
          >
            <CalendarPlus size={15} />
            <span>{saveTheDateLabel}</span>
          </button>
        </div>

        <div className="scratch-hint-row">
          <span>
            {isRevealed
              ? 'Dates revealed — tap Save the Date above!'
              : `${instruction}${progressPct > 0 ? ` (${progressPct}%)` : ''}`}
          </span>
          {!isRevealed && (
            <button
              type="button"
              className="scratch-fallback-btn"
              onClick={triggerFullReveal}
            >
              Tap here to reveal cleanly
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
