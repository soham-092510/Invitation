import React, { useId } from 'react';

interface FloralProps {
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Stroke-free, sculpted 3D-relief ivory rose, delicate wildflower twig,
 * and muted antique-gold leaf arrangement (matched to Image 1's embossed door aesthetic
 * within our White & Antique Gold palette).
 */
export const EmbossedDoorFloral: React.FC<
  FloralProps & { corner: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' }
> = ({ corner, className = '', style }) => {
  const uid = useId().replace(/:/g, '');
  const shSoft = `${uid}-shs`;
  const shDeep = `${uid}-shd`;
  const petalLit = `${uid}-pl`;
  const petalShade = `${uid}-ps`;
  const petalHeart = `${uid}-ph`;
  const leafGold = `${uid}-lg`;
  const leafIvory = `${uid}-li`;
  const budGrad = `${uid}-bg`;

  const transformMap: Record<string, string> = {
    'top-left': 'none',
    'top-right': 'scaleX(-1)',
    'bottom-left': 'scaleY(-1)',
    'bottom-right': 'scale(-1, -1)',
  };

  // Golden-ratio spiral stamens
  const stamens = Array.from({ length: 22 }, (_, i) => {
    const a = (i * 137.508 * Math.PI) / 180;
    const r = 1.8 + Math.sqrt(i) * 2.15;
    return {
      cx: Math.cos(a) * r,
      cy: Math.sin(a) * r,
      rad: i % 3 === 0 ? 1.85 : 1.3,
    };
  });

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 320 420"
      fill="none"
      className={className}
      style={{ transform: transformMap[corner], ...style }}
    >
      <defs>
        <filter id={shSoft} x="-25%" y="-25%" width="155%" height="155%">
          <feDropShadow
            dx="3"
            dy="6"
            stdDeviation="5.5"
            floodColor="#8d7652"
            floodOpacity="0.26"
          />
        </filter>
        <filter id={shDeep} x="-25%" y="-25%" width="155%" height="155%">
          <feDropShadow
            dx="2"
            dy="4"
            stdDeviation="3.2"
            floodColor="#7a6340"
            floodOpacity="0.3"
          />
        </filter>

        {/* Smooth stroke-free 3D petal shading */}
        <radialGradient id={petalLit} cx="30%" cy="24%" r="78%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="48%" stopColor="#fcf7ee" />
          <stop offset="82%" stopColor="#ede0c8" />
          <stop offset="100%" stopColor="#d7c29e" />
        </radialGradient>
        <radialGradient id={petalShade} cx="38%" cy="32%" r="74%">
          <stop offset="0%" stopColor="#fffdf9" />
          <stop offset="55%" stopColor="#f2e4cc" />
          <stop offset="100%" stopColor="#cbb181" />
        </radialGradient>
        <radialGradient id={petalHeart} cx="45%" cy="40%" r="65%">
          <stop offset="0%" stopColor="#f7ebd5" />
          <stop offset="100%" stopColor="#b8985b" />
        </radialGradient>

        {/* Muted olive-champagne antique gold leaves */}
        <linearGradient id={leafGold} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#dfd2b4" />
          <stop offset="48%" stopColor="#a79468" />
          <stop offset="100%" stopColor="#776742" />
        </linearGradient>
        <linearGradient id={leafIvory} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="65%" stopColor="#f2e7d2" />
          <stop offset="100%" stopColor="#d6c29d" />
        </linearGradient>
        <radialGradient id={budGrad} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="60%" stopColor="#f5e6cf" />
          <stop offset="100%" stopColor="#caa974" />
        </radialGradient>
      </defs>

      {/* Background branching twigs (softest depth) */}
      <g filter={`url(#${shSoft})`} opacity="0.96">
        <path
          d="M-6 20C68 58 134 118 176 208C198 256 184 316 142 368"
          stroke="#9e875c"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M42 42C126 26 202 48 264 98"
          stroke="#9e875c"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        <path
          d="M22 118C28 214 54 298 112 378"
          stroke="#9e875c"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <path
          d="M132 162C186 146 240 160 282 194"
          stroke="#9e875c"
          strokeWidth="1.1"
          strokeLinecap="round"
        />

        {/* Delicate raised ivory fern leaflets along outer sprays */}
        {Array.from({ length: 10 }, (_, i) => {
          const x = 136 + i * 14;
          const y = 34 + i * 7.5;
          return (
            <path
              key={`fr1-${i}`}
              d="M0 0C9 -12 22 -11 28 -1C19 9 8 8 0 0Z"
              transform={`translate(${x} ${y}) rotate(${-32 + i * 5.5})`}
              fill={`url(#${leafIvory})`}
            />
          );
        })}
        {Array.from({ length: 10 }, (_, i) => {
          const x = 44 + i * 10.5;
          const y = 228 + i * 16;
          return (
            <path
              key={`fr2-${i}`}
              d="M0 0C9 -12 22 -11 28 -1C19 9 8 8 0 0Z"
              transform={`translate(${x} ${y}) rotate(${42 + i * 4.5})`}
              fill={`url(#${leafIvory})`}
            />
          );
        })}
        {Array.from({ length: 7 }, (_, i) => {
          const x = 152 + i * 16;
          const y = 160 + i * 5;
          return (
            <path
              key={`fr3-${i}`}
              d="M0 0C8 -10 18 -9 23 -1C16 7 7 7 0 0Z"
              transform={`translate(${x} ${y}) rotate(${-12 + i * 7})`}
              fill={`url(#${leafIvory})`}
            />
          );
        })}

        {/* Sculpted muted olive-gold veined leaves */}
        {[
          [98, 60, -20, 1.05],
          [148, 166, 22, 0.96],
          [42, 188, 76, 1],
          [88, 280, 44, 0.88],
          [184, 98, 10, 0.78],
        ].map(([lx, ly, rot, sc], i) => (
          <g key={`lv-${i}`} transform={`translate(${lx} ${ly}) rotate(${rot}) scale(${sc})`}>
            <path
              d="M0 0C22 -22 56 -17 70 0C54 19 20 22 0 0Z"
              fill={`url(#${leafGold})`}
            />
            <path
              d="M4 0C22 -1 42 -1 62 0"
              stroke="#f6ebd6"
              strokeWidth="0.65"
              opacity="0.55"
            />
            <path
              d="M22 0L32 -9M36 0L46 -8M24 0L34 9M38 0L48 8"
              stroke="#f6ebd6"
              strokeWidth="0.45"
              opacity="0.38"
            />
          </g>
        ))}
      </g>

      {/* Foreground 3D-sculpted Ivory & Pearl Roses (zero harsh outlines) */}
      <g filter={`url(#${shDeep})`}>
        {/* Hero Rose */}
        <g transform="translate(94 128)">
          <circle r="56" fill={`url(#${petalShade})`} opacity="0.35" />
          {/* Outer ruffled petals */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <path
              key={`op-${deg}`}
              d="M0 -8C-22 -16 -34 -42 -15 -53C-5 -58 5 -58 15 -53C34 -42 22 -16 0 -8Z"
              transform={`rotate(${deg})`}
              fill={`url(#${petalLit})`}
            />
          ))}
          {/* Mid cupped petals */}
          {[18, 78, 138, 198, 258, 318].map((deg) => (
            <path
              key={`mp-${deg}`}
              d="M0 -5C-15 -11 -22 -29 -9 -36C-2 -39 2 -39 9 -36C22 -29 15 -11 0 -5Z"
              transform={`rotate(${deg})`}
              fill={`url(#${petalShade})`}
            />
          ))}
          {/* Inner soft petals */}
          {[36, 126, 216, 306].map((deg) => (
            <path
              key={`ip-${deg}`}
              d="M0 -2C-10 -7 -14 -19 -4 -23C0 -25 0 -25 4 -23C14 -19 10 -7 0 -2Z"
              transform={`rotate(${deg})`}
              fill={`url(#${petalLit})`}
            />
          ))}
          <circle cx="0" cy="0" r="13" fill={`url(#${petalHeart})`} opacity="0.6" />
          {stamens.map((s, idx) => (
            <circle
              key={`st-${idx}`}
              cx={s.cx}
              cy={s.cy}
              r={s.rad}
              fill="#fffdf8"
              stroke="#b8985b"
              strokeWidth="0.35"
            />
          ))}
        </g>

        {/* Upper Corner Rose */}
        <g transform="translate(22 36) scale(0.76)">
          {[0, 51, 102, 153, 204, 255, 306].map((deg) => (
            <path
              key={`up-${deg}`}
              d="M0 -7C-20 -14 -28 -36 -11 -45C-3 -49 3 -49 11 -45C28 -36 20 -14 0 -7Z"
              transform={`rotate(${deg})`}
              fill={`url(#${petalLit})`}
            />
          ))}
          {[24, 144, 264].map((deg) => (
            <path
              key={`ump-${deg}`}
              d="M0 -3C-12 -8 -16 -22 -5 -26C0 -28 0 -28 5 -26C16 -22 12 -8 0 -3Z"
              transform={`rotate(${deg})`}
              fill={`url(#${petalShade})`}
            />
          ))}
          {stamens.slice(0, 11).map((s, idx) => (
            <circle
              key={`ust-${idx}`}
              cx={s.cx * 0.85}
              cy={s.cy * 0.85}
              r={s.rad}
              fill="#fffdf8"
              stroke="#b8985b"
              strokeWidth="0.35"
            />
          ))}
        </g>

        {/* Smaller Delicate Wild Blossoms */}
        {[
          [206, 158, 0.72],
          [176, 226, 0.56],
          [28, 256, 0.68],
          [130, 326, 0.62],
        ].map(([bx, by, bs], idx) => (
          <g key={`wb-${idx}`} transform={`translate(${bx} ${by}) scale(${bs})`}>
            {[0, 72, 144, 216, 288].map((deg) => (
              <path
                key={deg}
                d="M0 -2C-9 -8 -12 -21 0 -25C12 -21 9 -8 0 -2Z"
                transform={`rotate(${deg})`}
                fill={`url(#${petalLit})`}
              />
            ))}
            <circle cx="0" cy="0" r="4.5" fill={`url(#${petalHeart})`} />
            <circle cx="-1.5" cy="-1.5" r="1.4" fill="#ffffff" />
          </g>
        ))}

        {/* Delicate raised blossom buds */}
        {[
          [264, 98, 4.4],
          [282, 194, 4.1],
          [246, 138, 3.3],
          [142, 368, 4.6],
          [112, 378, 3.8],
          [170, 98, 3.4],
          [74, 206, 3.6],
        ].map(([cx, cy, r], i) => (
          <circle key={`bd-${i}`} cx={cx} cy={cy} r={r} fill={`url(#${budGrad})`} />
        ))}
      </g>
    </svg>
  );
};

/**
 * Sculpted raised-ivory leaf wreath bursting symmetrically behind the centered oval cameo.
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
      viewBox="0 0 280 300"
      fill="none"
      className={className}
      style={style}
    >
      <defs>
        <filter id={shId} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="2" dy="4" stdDeviation="4" floodColor="#8d7652" floodOpacity="0.28" />
        </filter>
        <linearGradient id={leafId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="60%" stopColor="#f4e8d2" />
          <stop offset="100%" stopColor="#cbb282" />
        </linearGradient>
      </defs>
      <g filter={`url(#${shId})`}>
        {[
          [164, 46, 20, 32, 9],
          [194, 72, 36, 30, 9.5],
          [214, 112, 54, 30, 9.5],
          [210, 158, 74, 28, 9],
          [188, 202, 98, 28, 9],
          [116, 250, 204, 30, 9],
          [84, 214, 218, 30, 9],
          [66, 170, 236, 28, 9],
          [70, 124, 256, 28, 9],
          [94, 82, 282, 24, 8],
        ].map(([x, y, rot, rx, ry], idx) => (
          <ellipse
            key={idx}
            cx={x}
            cy={y}
            rx={rx}
            ry={ry}
            transform={`rotate(${rot} ${x} ${y})`}
            fill={`url(#${leafId})`}
          />
        ))}
        {[
          [146, 16, 4.4],
          [224, 58, 4],
          [238, 138, 4.2],
          [48, 146, 4.2],
          [102, 274, 4.4],
        ].map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} fill={`url(#${leafId})`} />
        ))}
      </g>
    </svg>
  );
};

/**
 * Stroke-free, fine-art White & Antique Gold Botanical Arrangements
 * for the side rails & corner compositions of the main invitation.
 */
export const IvoryRoseArrangement: React.FC<
  FloralProps & {
    variant?:
      | 'left-cascading'
      | 'right-arching'
      | 'corner-bloom'
      | 'orchid-spray';
  }
> = ({ className = '', style, variant = 'left-cascading' }) => {
  const uid = useId().replace(/:/g, '');
  const shId = `${uid}-sh`;
  const petalLit = `${uid}-pl`;
  const petalShade = `${uid}-ps`;
  const goldLeaf = `${uid}-gl`;
  const budGrad = `${uid}-bg`;

  const stamens = Array.from({ length: 14 }, (_, i) => {
    const a = (i * 137.508 * Math.PI) / 180;
    const r = 1.6 + Math.sqrt(i) * 1.85;
    return {
      cx: Math.cos(a) * r,
      cy: Math.sin(a) * r,
      rad: i % 3 === 0 ? 1.6 : 1.15,
    };
  });

  if (variant === 'orchid-spray') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 220 260"
        fill="none"
        className={className}
        style={style}
      >
        <defs>
          <filter id={shId} x="-20%" y="-20%" width="145%" height="145%">
            <feDropShadow dx="2" dy="4" stdDeviation="3.5" floodColor="#9e8250" floodOpacity="0.2" />
          </filter>
          <radialGradient id={petalLit} cx="32%" cy="28%" r="76%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="60%" stopColor="#fffaf0" />
            <stop offset="100%" stopColor="#ead8b6" />
          </radialGradient>
          <radialGradient id={petalShade} cx="38%" cy="34%" r="72%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="62%" stopColor="#f3e3c6" />
            <stop offset="100%" stopColor="#cbb07c" />
          </radialGradient>
          <linearGradient id={goldLeaf} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#e5d7b8" />
            <stop offset="52%" stopColor="#b29863" />
            <stop offset="100%" stopColor="#856e40" />
          </linearGradient>
          <radialGradient id={budGrad} cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#d4b882" />
          </radialGradient>
        </defs>

        <g filter={`url(#${shId})`}>
          <path
            d="M16 232C48 164 90 112 154 60C178 42 198 32 214 26"
            stroke="#a88f5c"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M84 128C120 120 154 132 182 158"
            stroke="#a88f5c"
            strokeWidth="1.15"
            strokeLinecap="round"
          />
          <path
            d="M52 178C34 150 42 126 68 116C74 142 66 164 52 178Z"
            fill={`url(#${goldLeaf})`}
            opacity="0.82"
          />
          <path
            d="M128 84C138 56 160 44 188 48C172 72 150 84 128 84Z"
            fill={`url(#${goldLeaf})`}
            opacity="0.78"
          />

          {/* White Orchid */}
          <g transform="translate(88 124) rotate(-12)">
            <path d="M0 -4C-12 -10 -16 -28 0 -34C16 -28 12 -10 0 -4Z" fill={`url(#${petalLit})`} />
            <path d="M-4 0C-14 -10 -32 -12 -36 0C-32 12 -14 10 -4 0Z" transform="rotate(-10)" fill={`url(#${petalLit})`} />
            <path d="M4 0C14 -10 32 -12 36 0C32 12 14 10 4 0Z" transform="rotate(10)" fill={`url(#${petalLit})`} />
            <path d="M-2 4C-14 12 -22 28 -10 34C0 36 6 20 -2 4Z" fill={`url(#${petalShade})`} />
            <path d="M2 4C14 12 22 28 10 34C0 36 -6 20 2 4Z" fill={`url(#${petalShade})`} />
            <circle cx="0" cy="2" r="5.5" fill="#d9bd86" />
            <circle cx="-1.5" cy="0.5" r="1.8" fill="#ffffff" />
          </g>

          {/* White Blossom */}
          <g transform="translate(154 74) rotate(18) scale(0.76)">
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <path
                key={deg}
                d="M0 0C-9 -14 -7 -30 0 -36C7 -30 9 -14 0 0Z"
                transform={`rotate(${deg})`}
                fill={`url(#${petalLit})`}
              />
            ))}
            <circle cx="0" cy="0" r="4.5" fill="#c6a15b" />
          </g>

          {[
            [148, 134, 4.4],
            [164, 146, 3.6],
            [176, 132, 4.1],
            [184, 152, 3.1],
            [40, 206, 3.8],
          ].map(([cx, cy, r], i) => (
            <circle key={i} cx={cx} cy={cy} r={r} fill={`url(#${budGrad})`} />
          ))}
        </g>
      </svg>
    );
  }

  if (variant === 'corner-bloom') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 210 210"
        fill="none"
        className={className}
        style={style}
      >
        <defs>
          <filter id={shId} x="-20%" y="-20%" width="145%" height="145%">
            <feDropShadow dx="2" dy="4" stdDeviation="3.2" floodColor="#9e8250" floodOpacity="0.22" />
          </filter>
          <radialGradient id={petalLit} cx="32%" cy="28%" r="76%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="60%" stopColor="#fffaf0" />
            <stop offset="100%" stopColor="#ead8b6" />
          </radialGradient>
          <radialGradient id={petalShade} cx="38%" cy="34%" r="72%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="62%" stopColor="#f3e3c6" />
            <stop offset="100%" stopColor="#cbb07c" />
          </radialGradient>
          <linearGradient id={goldLeaf} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#e5d7b8" />
            <stop offset="52%" stopColor="#b29863" />
            <stop offset="100%" stopColor="#856e40" />
          </linearGradient>
          <radialGradient id={budGrad} cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#d4b882" />
          </radialGradient>
        </defs>

        <g filter={`url(#${shId})`}>
          <path
            d="M12 172C22 104 58 58 124 28C150 16 174 14 194 16"
            stroke="#a88f5c"
            strokeWidth="1.45"
            strokeLinecap="round"
          />
          <path
            d="M48 118C82 108 106 86 124 58"
            stroke="#a88f5c"
            strokeWidth="1.15"
            strokeLinecap="round"
          />
          <path
            d="M28 94C22 66 34 46 58 38C60 60 48 80 28 94Z"
            fill={`url(#${goldLeaf})`}
            opacity="0.82"
          />
          <path
            d="M92 48C102 24 122 14 146 18C132 38 112 48 92 48Z"
            fill={`url(#${goldLeaf})`}
            opacity="0.78"
          />

          {/* Sculpted White Garden Rose */}
          <g transform="translate(64 64) scale(0.84)">
            {[0, 51, 102, 153, 204, 255, 306].map((deg) => (
              <path
                key={deg}
                d="M0 -6C-18 -14 -26 -34 -10 -42C-3 -45 3 -45 10 -42C26 -34 18 -14 0 -6Z"
                transform={`rotate(${deg})`}
                fill={`url(#${petalLit})`}
              />
            ))}
            {[24, 144, 264].map((deg) => (
              <path
                key={deg}
                d="M0 -3C-11 -8 -15 -20 -4 -24C0 -25 0 -25 4 -24C15 -20 11 -8 0 -3Z"
                transform={`rotate(${deg})`}
                fill={`url(#${petalShade})`}
              />
            ))}
            {stamens.slice(0, 10).map((s, idx) => (
              <circle key={idx} cx={s.cx * 0.8} cy={s.cy * 0.8} r={s.rad} fill="#fffdf8" stroke="#b8985b" strokeWidth="0.3" />
            ))}
          </g>

          {/* Secondary Jasmine */}
          <g transform="translate(132 36) scale(0.68)">
            {[0, 72, 144, 216, 288].map((deg) => (
              <path
                key={deg}
                d="M0 -2C-9 -8 -11 -20 0 -24C11 -20 9 -8 0 -2Z"
                transform={`rotate(${deg})`}
                fill={`url(#${petalLit})`}
              />
            ))}
            <circle cx="0" cy="0" r="4.5" fill="#d9bd86" />
          </g>

          {[
            [26, 134, 4.2],
            [102, 86, 3.4],
            [168, 24, 3.8],
          ].map(([cx, cy, r], i) => (
            <circle key={i} cx={cx} cy={cy} r={r} fill={`url(#${budGrad})`} />
          ))}
        </g>
      </svg>
    );
  }

  // 'left-cascading' or 'right-arching'
  const isRight = variant === 'right-arching';
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 240 450"
      fill="none"
      className={className}
      style={{
        transform: isRight ? 'scaleX(-1)' : undefined,
        ...style,
      }}
    >
      <defs>
        <filter id={shId} x="-20%" y="-20%" width="145%" height="145%">
          <feDropShadow dx="2" dy="5" stdDeviation="4" floodColor="#9e8250" floodOpacity="0.22" />
        </filter>
        <radialGradient id={petalLit} cx="32%" cy="28%" r="76%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="60%" stopColor="#fffaf0" />
          <stop offset="100%" stopColor="#ead8b6" />
        </radialGradient>
        <radialGradient id={petalShade} cx="38%" cy="34%" r="72%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="62%" stopColor="#f3e3c6" />
          <stop offset="100%" stopColor="#cbb07c" />
        </radialGradient>
        <linearGradient id={goldLeaf} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e5d7b8" />
          <stop offset="52%" stopColor="#b29863" />
          <stop offset="100%" stopColor="#856e40" />
        </linearGradient>
        <radialGradient id={budGrad} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#d4b882" />
        </radialGradient>
      </defs>

      <g filter={`url(#${shId})`}>
        <path
          d="M14 16C70 78 100 150 84 234C70 304 34 368 12 436"
          stroke="#a88f5c"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d="M80 144C126 132 164 152 190 190"
          stroke="#a88f5c"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <path
          d="M72 268C120 274 152 300 172 340"
          stroke="#a88f5c"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M44 74C74 58 102 68 114 92C86 102 60 94 44 74Z"
          fill={`url(#${goldLeaf})`}
          opacity="0.82"
        />
        <path
          d="M84 198C118 184 146 196 156 222C126 228 100 218 84 198Z"
          fill={`url(#${goldLeaf})`}
          opacity="0.78"
        />
        <path
          d="M42 332C76 328 104 348 110 376C80 374 56 358 42 332Z"
          fill={`url(#${goldLeaf})`}
          opacity="0.84"
        />

        {/* Grand White Rose */}
        <g transform="translate(88 140) rotate(12)">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <path
              key={deg}
              d="M0 -7C-20 -15 -30 -38 -13 -48C-4 -52 4 -52 13 -48C30 -38 20 -15 0 -7Z"
              transform={`rotate(${deg})`}
              fill={`url(#${petalLit})`}
            />
          ))}
          {[24, 96, 168, 240, 312].map((deg) => (
            <path
              key={deg}
              d="M0 -4C-13 -9 -18 -24 -7 -30C-1 -33 1 -33 7 -30C18 -24 13 -9 0 -4Z"
              transform={`rotate(${deg})`}
              fill={`url(#${petalShade})`}
            />
          ))}
          {stamens.map((s, idx) => (
            <circle key={idx} cx={s.cx} cy={s.cy} r={s.rad} fill="#fffdf8" stroke="#b8985b" strokeWidth="0.3" />
          ))}
        </g>

        {/* Jasmine Blossom */}
        <g transform="translate(162 180) scale(0.84)">
          {[0, 72, 144, 216, 288].map((deg) => (
            <path
              key={deg}
              d="M0 -2C-9 -8 -12 -21 0 -25C12 -21 9 -8 0 -2Z"
              transform={`rotate(${deg})`}
              fill={`url(#${petalLit})`}
            />
          ))}
          <circle cx="0" cy="0" r="4.5" fill="#d9bd86" />
        </g>

        {/* Lower Rose */}
        <g transform="translate(76 276) rotate(-18) scale(0.8)">
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <path
              key={deg}
              d="M0 -5C-15 -11 -22 -28 -9 -35C-2 -38 2 -38 9 -35C22 -28 15 -11 0 -5Z"
              transform={`rotate(${deg})`}
              fill={`url(#${petalLit})`}
            />
          ))}
          {stamens.slice(0, 9).map((s, idx) => (
            <circle key={idx} cx={s.cx * 0.75} cy={s.cy * 0.75} r={s.rad} fill="#fffdf8" stroke="#b8985b" strokeWidth="0.3" />
          ))}
        </g>

        {[
          [184, 202, 4.2],
          [192, 218, 3],
          [156, 330, 4.5],
          [172, 344, 3.3],
          [118, 54, 3.6],
        ].map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} fill={`url(#${budGrad})`} />
        ))}
      </g>
    </svg>
  );
};

export const HangingPearlGarland: React.FC<FloralProps> = ({
  className = '',
  style,
}) => {
  const uid = useId().replace(/:/g, '');
  const pearlId = `${uid}-gp`;
  const petalId = `${uid}-gpet`;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 680 96"
      fill="none"
      className={className}
      style={style}
    >
      <defs>
        <radialGradient id={pearlId} cx="32%" cy="28%" r="70%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="60%" stopColor="#f5ebd4" />
          <stop offset="100%" stopColor="#c6a15b" />
        </radialGradient>
        <radialGradient id={petalId} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="70%" stopColor="#fffcf7" />
          <stop offset="100%" stopColor="#e8d5a3" />
        </radialGradient>
      </defs>

      <path
        d="M20 8C110 66 230 66 340 16C450 66 570 66 660 8"
        stroke="#c6a15b"
        strokeWidth="1.4"
        opacity="0.85"
      />
      <path
        d="M80 8C160 44 260 44 340 16C420 44 520 44 600 8"
        stroke="rgba(198, 161, 91, 0.45)"
        strokeWidth="1"
      />

      {[120, 180, 240, 340, 440, 500, 560].map((x, i) => {
        const y = x === 340 ? 28 : i % 2 === 0 ? 52 : 62;
        return (
          <g key={x} transform={`translate(${x} ${y})`}>
            <line x1="0" y1="-16" x2="0" y2="10" stroke="#c6a15b" strokeWidth="0.9" opacity="0.72" />
            <circle cx="0" cy="12" r={x === 340 ? 6 : 4.2} fill={`url(#${pearlId})`} />
          </g>
        );
      })}

      <g transform="translate(340 18)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <path
            key={deg}
            d="M0 -2C-5 -6 -6 -13 0 -16C6 -13 5 -6 0 -2Z"
            transform={`rotate(${deg})`}
            fill={`url(#${petalId})`}
          />
        ))}
        <circle cx="0" cy="0" r="3.6" fill={`url(#${pearlId})`} />
      </g>
    </svg>
  );
};
