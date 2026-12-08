import React, { useId } from 'react';

interface FloralProps {
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Ruffled, 3D-sculpted embossed corner rose & fern cluster matching Image 1
 * in our pure White, Warm Ivory & Antique Gold theme (#FFFFFF, #FFFCF7, #F5EBD4, #C6A15B).
 */
export const EmbossedDoorFloral: React.FC<
  FloralProps & { corner: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' }
> = ({ corner, className = '', style }) => {
  const uid = useId().replace(/:/g, '');
  const shadowId = `${uid}-sh`;
  const roseOuter = `${uid}-ro`;
  const roseMid = `${uid}-rm`;
  const roseCenter = `${uid}-rc`;
  const leafGold = `${uid}-lg`;
  const leafCream = `${uid}-lc`;

  const transformMap: Record<string, string> = {
    'top-left': 'none',
    'top-right': 'scaleX(-1)',
    'bottom-left': 'scaleY(-1)',
    'bottom-right': 'scale(-1, -1)',
  };

  // 18 clustered stamen beads for rich botanical realism
  const stamens = Array.from({ length: 18 }, (_, i) => {
    const angle = (i * 137.5 * Math.PI) / 180;
    const dist = 2.5 + Math.sqrt(i) * 2.1;
    return {
      cx: Math.cos(angle) * dist,
      cy: Math.sin(angle) * dist,
      r: i % 3 === 0 ? 2.1 : 1.5,
    };
  });

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 280 380"
      fill="none"
      className={className}
      style={{ transform: transformMap[corner], ...style }}
    >
      <defs>
        <filter id={shadowId} x="-20%" y="-20%" width="145%" height="145%">
          <feDropShadow
            dx="4"
            dy="6"
            stdDeviation="5"
            floodColor="#8c7248"
            floodOpacity="0.34"
          />
        </filter>
        <radialGradient id={roseOuter} cx="32%" cy="28%" r="76%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="52%" stopColor="#fcf7ed" />
          <stop offset="84%" stopColor="#ecddc0" />
          <stop offset="100%" stopColor="#cdb27e" />
        </radialGradient>
        <radialGradient id={roseMid} cx="36%" cy="32%" r="72%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="58%" stopColor="#f5e9d0" />
          <stop offset="100%" stopColor="#bfa166" />
        </radialGradient>
        <radialGradient id={roseCenter} cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#fffdf8" />
          <stop offset="100%" stopColor="#b08d45" />
        </radialGradient>
        <linearGradient id={leafGold} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#efe2c4" />
          <stop offset="52%" stopColor="#b8985b" />
          <stop offset="100%" stopColor="#7a6337" />
        </linearGradient>
        <linearGradient id={leafCream} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="65%" stopColor="#f5ebd4" />
          <stop offset="100%" stopColor="#d4bb88" />
        </linearGradient>
      </defs>

      <g filter={`url(#${shadowId})`}>
        {/* Delicate wild blossom twigs reaching inward */}
        <path
          d="M4 12C68 48 124 106 160 190C178 232 160 288 122 332"
          stroke={`url(#${leafGold})`}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M48 34C122 24 188 46 244 92"
          stroke={`url(#${leafGold})`}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M22 108C26 196 46 274 96 346"
          stroke={`url(#${leafGold})`}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M116 146C168 134 218 148 256 178"
          stroke={`url(#${leafGold})`}
          strokeWidth="1.2"
          strokeLinecap="round"
        />

        {/* Feathery embossed fern fronds behind roses */}
        {Array.from({ length: 8 }, (_, i) => {
          const x = 128 + i * 15;
          const y = 38 + i * 8;
          return (
            <g key={`ft-${i}`} transform={`translate(${x} ${y}) rotate(${-26 + i * 5})`}>
              <path
                d="M0 0C8 -12 20 -12 26 -2C18 8 8 8 0 0Z"
                fill={`url(#${leafCream})`}
                stroke="#c6a15b"
                strokeWidth="0.55"
              />
            </g>
          );
        })}
        {Array.from({ length: 8 }, (_, i) => {
          const x = 44 + i * 10;
          const y = 216 + i * 17;
          return (
            <g key={`fb-${i}`} transform={`translate(${x} ${y}) rotate(${46 + i * 4})`}>
              <path
                d="M0 0C8 -12 20 -12 26 -2C18 8 8 8 0 0Z"
                fill={`url(#${leafCream})`}
                stroke="#c6a15b"
                strokeWidth="0.55"
              />
            </g>
          );
        })}

        {/* Sculpted antique-gold leaves with center rib vein */}
        {[
          [94, 58, -18, 1],
          [134, 152, 24, 0.92],
          [38, 178, 72, 0.95],
          [78, 258, 42, 0.85],
        ].map(([lx, ly, rot, sc], i) => (
          <g key={`lv-${i}`} transform={`translate(${lx} ${ly}) rotate(${rot}) scale(${sc})`}>
            <path
              d="M0 0C22 -22 54 -18 68 0C52 20 20 22 0 0Z"
              fill={`url(#${leafGold})`}
              stroke="#fffcf7"
              strokeWidth="0.6"
            />
            <path d="M4 0L58 0" stroke="#fff7e6" strokeWidth="0.7" opacity="0.7" />
          </g>
        ))}

        {/* Hero 3D Ruffled Cream-Ivory Garden Rose */}
        <g transform="translate(88 120)">
          <circle r="58" fill={`url(#${roseOuter})`} opacity="0.48" />
          {[0, 51, 102, 153, 204, 255, 306].map((deg) => (
            <path
              key={`op-${deg}`}
              d="M0 -8C-24 -18 -34 -44 -14 -54C-4 -59 4 -59 14 -54C34 -44 24 -18 0 -8Z"
              transform={`rotate(${deg})`}
              fill={`url(#${roseOuter})`}
              stroke="#bfa166"
              strokeWidth="0.65"
            />
          ))}
          {[22, 94, 166, 238, 310].map((deg) => (
            <path
              key={`mp-${deg}`}
              d="M0 -4C-16 -12 -22 -30 -8 -36C0 -39 4 -39 8 -36C22 -30 16 -12 0 -4Z"
              transform={`rotate(${deg})`}
              fill={`url(#${roseMid})`}
              stroke="#b08d45"
              strokeWidth="0.6"
            />
          ))}
          <circle cx="0" cy="0" r="14" fill={`url(#${roseCenter})`} opacity="0.55" />
          {stamens.map((s, idx) => (
            <circle
              key={`st-${idx}`}
              cx={s.cx}
              cy={s.cy}
              r={s.r}
              fill="#ffffff"
              stroke="#b08d45"
              strokeWidth="0.55"
            />
          ))}
        </g>

        {/* Upper Corner Rose */}
        <g transform="translate(24 34) scale(0.74)">
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <path
              key={`up-${deg}`}
              d="M0 -6C-20 -14 -28 -36 -10 -44C-2 -48 2 -48 10 -44C28 -36 20 -14 0 -6Z"
              transform={`rotate(${deg})`}
              fill={`url(#${roseOuter})`}
              stroke="#bfa166"
              strokeWidth="0.65"
            />
          ))}
          {stamens.slice(0, 10).map((s, idx) => (
            <circle
              key={`ust-${idx}`}
              cx={s.cx * 0.85}
              cy={s.cy * 0.85}
              r={s.r}
              fill="#ffffff"
              stroke="#b08d45"
              strokeWidth="0.55"
            />
          ))}
        </g>

        {/* Delicate 5-petal wild blossoms & buds */}
        {[
          [194, 152, 0.72],
          [166, 214, 0.58],
          [32, 238, 0.68],
          [116, 306, 0.62],
        ].map(([bx, by, bs], idx) => (
          <g key={`wb-${idx}`} transform={`translate(${bx} ${by}) scale(${bs})`}>
            {[0, 72, 144, 216, 288].map((deg) => (
              <path
                key={deg}
                d="M0 -2C-9 -8 -11 -20 0 -24C11 -20 9 -8 0 -2Z"
                transform={`rotate(${deg})`}
                fill={`url(#${roseOuter})`}
                stroke="#c6a15b"
                strokeWidth="0.65"
              />
            ))}
            <circle cx="0" cy="0" r="4.5" fill="#e8d5a3" stroke="#b08d45" strokeWidth="0.7" />
          </g>
        ))}

        {/* Pearl & ivory bud dots along slender branches */}
        {[
          [242, 92, 4.2],
          [256, 178, 3.8],
          [228, 134, 3.2],
          [124, 334, 4.4],
          [98, 350, 3.6],
          [156, 102, 3.4],
        ].map(([cx, cy, r], i) => (
          <circle
            key={`bd-${i}`}
            cx={cx}
            cy={cy}
            r={r}
            fill="#ffffff"
            stroke="#c6a15b"
            strokeWidth="0.8"
          />
        ))}
      </g>
    </svg>
  );
};

/**
 * Embossed botanical leaf halo bursting radially behind the central Tap to Open oval cameo.
 */
export const CameoFoliageHalo: React.FC<FloralProps> = ({
  className = '',
  style,
}) => {
  const uid = useId().replace(/:/g, '');
  const leafId = `${uid}-cf`;
  const shId = `${uid}-cs`;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 260 280"
      fill="none"
      className={className}
      style={style}
    >
      <defs>
        <filter id={shId} x="-15%" y="-15%" width="135%" height="135%">
          <feDropShadow dx="2" dy="4" stdDeviation="3.5" floodColor="#8c7248" floodOpacity="0.28" />
        </filter>
        <linearGradient id={leafId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="65%" stopColor="#f5ebd4" />
          <stop offset="100%" stopColor="#cbb076" />
        </linearGradient>
      </defs>
      <g filter={`url(#${shId})`}>
        {[
          [158, 48, 22, 28, 8.5],
          [186, 76, 36, 26, 9],
          [202, 112, 54, 26, 9],
          [198, 154, 74, 24, 8.5],
          [176, 194, 98, 24, 8.5],
          [102, 232, 204, 26, 8.5],
          [74, 200, 218, 26, 8.5],
          [60, 162, 236, 24, 8.5],
          [64, 120, 256, 24, 8.5],
          [88, 82, 282, 22, 7.5],
        ].map(([x, y, rot, rx, ry], idx) => (
          <ellipse
            key={idx}
            cx={x}
            cy={y}
            rx={rx}
            ry={ry}
            transform={`rotate(${rot} ${x} ${y})`}
            fill={`url(#${leafId})`}
            stroke="#c6a15b"
            strokeWidth="0.7"
          />
        ))}
        {[
          [138, 20, 4.2],
          [210, 60, 3.8],
          [224, 134, 4],
          [52, 140, 4],
          [94, 252, 4.2],
        ].map(([cx, cy, r], i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={r}
            fill="#ffffff"
            stroke="#c6a15b"
            strokeWidth="0.8"
          />
        ))}
      </g>
    </svg>
  );
};

/**
 * Fine-art botanical floral spray overlapping the continuous phone-frame border (Image 2 style)
 * in strict White & Antique Gold.
 */
export const BorderFlowerCluster: React.FC<
  FloralProps & { side?: 'left' | 'right'; flipY?: boolean }
> = ({ side = 'left', flipY = false, className = '', style }) => {
  const uid = useId().replace(/:/g, '');
  const shId = `${uid}-sh`;
  const petalWhite = `${uid}-pw`;
  const petalCream = `${uid}-pc`;
  const goldLeaf = `${uid}-gl`;

  const sx = side === 'right' ? -1 : 1;
  const sy = flipY ? -1 : 1;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 220"
      fill="none"
      className={className}
      style={{
        transform: `scale(${sx}, ${sy})`,
        ...style,
      }}
    >
      <defs>
        <filter id={shId} x="-15%" y="-15%" width="135%" height="135%">
          <feDropShadow dx="2" dy="3" stdDeviation="2.5" floodColor="#9e8250" floodOpacity="0.22" />
        </filter>
        <radialGradient id={petalWhite} cx="35%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="65%" stopColor="#fffcf7" />
          <stop offset="100%" stopColor="#f2e4c7" />
        </radialGradient>
        <radialGradient id={petalCream} cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#e4cda0" />
        </radialGradient>
        <linearGradient id={goldLeaf} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f5ebd4" />
          <stop offset="50%" stopColor="#c6a15b" />
          <stop offset="100%" stopColor="#8d7038" />
        </linearGradient>
      </defs>

      <g filter={`url(#${shId})`}>
        <path
          d="M4 16C48 44 84 86 112 146C122 168 112 194 92 212"
          stroke={`url(#${goldLeaf})`}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M36 42C82 34 128 46 164 76"
          stroke={`url(#${goldLeaf})`}
          strokeWidth="1.2"
          strokeLinecap="round"
        />

        {[
          [66, 44, -22, 0.72],
          [18, 128, 68, 0.7],
          [94, 126, 20, 0.65],
        ].map(([lx, ly, rot, sc], i) => (
          <path
            key={i}
            d="M0 0C16 -16 40 -14 52 0C38 15 16 16 0 0Z"
            transform={`translate(${lx} ${ly}) rotate(${rot}) scale(${sc})`}
            fill={`url(#${goldLeaf})`}
            opacity="0.78"
          />
        ))}

        {/* Cluster Blossom 1 */}
        <g transform="translate(46 58)">
          {[0, 72, 144, 216, 288].map((deg) => (
            <path
              key={deg}
              d="M0 -4C-12 -10 -16 -24 -6 -28C0 -30 0 -30 6 -28C16 -24 12 -10 0 -4Z"
              transform={`rotate(${deg})`}
              fill={`url(#${petalWhite})`}
              stroke="#c6a15b"
              strokeWidth="0.6"
            />
          ))}
          <circle cx="0" cy="0" r="5" fill={`url(#${petalCream})`} stroke="#b08d45" strokeWidth="0.7" />
        </g>

        {/* Cluster Blossom 2 */}
        <g transform="translate(106 86) scale(0.75)">
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <path
              key={deg}
              d="M0 -3C-10 -8 -13 -20 -4 -24C0 -25 0 -25 4 -24C13 -20 10 -8 0 -3Z"
              transform={`rotate(${deg})`}
              fill={`url(#${petalWhite})`}
              stroke="#c6a15b"
              strokeWidth="0.6"
            />
          ))}
          <circle cx="0" cy="0" r="4.5" fill="#e8d5a3" stroke="#b08d45" strokeWidth="0.7" />
        </g>

        {/* Delicate buds */}
        {[
          [148, 72, 3.6],
          [164, 82, 2.8],
          [92, 174, 3.8],
          [110, 186, 3],
          [66, 198, 3.4],
        ].map(([cx, cy, r], i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={r}
            fill="#ffffff"
            stroke="#c6a15b"
            strokeWidth="0.75"
          />
        ))}
      </g>
    </svg>
  );
};

// Backwards-compatible exports used by other components
export const IvoryRoseArrangement: React.FC<
  FloralProps & {
    variant?:
      | 'left-cascading'
      | 'right-arching'
      | 'corner-bloom'
      | 'orchid-spray';
  }
> = ({ variant = 'left-cascading', className = '', style }) => {
  const side = variant === 'right-arching' ? 'right' : 'left';
  return <BorderFlowerCluster side={side} className={className} style={style} />;
};

export const HangingPearlGarland: React.FC<FloralProps> = ({
  className = '',
  style,
}) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 420 58"
    fill="none"
    className={className}
    style={style}
  >
    <path
      d="M14 6C92 44 156 44 210 12C264 44 328 44 406 6"
      stroke="#c6a15b"
      strokeWidth="1.2"
      opacity="0.82"
    />
    {[80, 145, 210, 275, 340].map((x, idx) => (
      <circle
        key={x}
        cx={x}
        cy={x === 210 ? 18 : idx % 2 === 0 ? 34 : 39}
        r={x === 210 ? 4.5 : 3.2}
        fill="#ffffff"
        stroke="#c6a15b"
        strokeWidth="0.8"
      />
    ))}
  </svg>
);
