import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HangingPearlGarland, IvoryRoseArrangement } from './FloralAssets';

gsap.registerPlugin(ScrollTrigger);

interface PalaceFloralWorldProps {
  active: boolean;
}

/**
 * Rich multi-layered White & Antique Gold botanical perimeter framing
 * left & right edges with differentiated parallax speeds and soft ivory depth.
 */
export const PalaceFloralWorld: React.FC<PalaceFloralWorldProps> = ({ active }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!active || !containerRef.current) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.floral-rail-item', {
        opacity: 0,
        scale: 0.92,
        duration: 1.4,
        stagger: 0.14,
        ease: 'power2.out',
      });

      gsap.to('.floral-depth-near', {
        yPercent: -15,
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.2,
        },
      });

      gsap.to('.floral-depth-far', {
        yPercent: -6,
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.8,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [active]);

  if (!active) return null;

  return (
    <div ref={containerRef} className="palace-floral-world" aria-hidden="true">
      <div className="floral-top-garland animate-sway-gentle">
        <HangingPearlGarland style={{ width: '100%', height: 'auto' }} />
      </div>

      {/* Far background soft golden-ivory floral depth layer */}
      <div className="floral-rail floral-rail--left floral-depth-far floral-rail--mist">
        <IvoryRoseArrangement
          variant="orchid-spray"
          className="floral-rail-item animate-sway-slow"
          style={{ width: '190px' }}
        />
      </div>
      <div className="floral-rail floral-rail--right floral-depth-far floral-rail--mist">
        <IvoryRoseArrangement
          variant="orchid-spray"
          className="floral-rail-item animate-sway-slow-alt"
          style={{ width: '190px', transform: 'scaleX(-1)' }}
        />
      </div>

      {/* Near crisp white rose, jasmine, lily & antique gold vine sprays */}
      <div className="floral-rail floral-rail--left floral-depth-near">
        <div className="floral-slot floral-slot--top">
          <IvoryRoseArrangement
            variant="left-cascading"
            className="floral-rail-item animate-sway-gentle"
          />
        </div>
        <div className="floral-slot floral-slot--mid">
          <IvoryRoseArrangement
            variant="orchid-spray"
            className="floral-rail-item animate-sway-slow-alt"
          />
        </div>
        <div className="floral-slot floral-slot--low">
          <IvoryRoseArrangement
            variant="left-cascading"
            className="floral-rail-item animate-sway-slow"
          />
        </div>
      </div>

      <div className="floral-rail floral-rail--right floral-depth-near">
        <div className="floral-slot floral-slot--top">
          <IvoryRoseArrangement
            variant="right-arching"
            className="floral-rail-item animate-sway-slow-alt"
          />
        </div>
        <div className="floral-slot floral-slot--mid">
          <IvoryRoseArrangement
            variant="orchid-spray"
            className="floral-rail-item animate-sway-gentle"
            style={{ transform: 'scaleX(-1)' }}
          />
        </div>
        <div className="floral-slot floral-slot--low">
          <IvoryRoseArrangement
            variant="right-arching"
            className="floral-rail-item animate-sway-slow"
          />
        </div>
      </div>
    </div>
  );
};
