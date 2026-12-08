import React, { useId } from 'react';

interface FloralProps {
  className?: string;
  style?: React.CSSProperties;
}

/**
 * 3D-Relief Embossed Ivory & Antique Gold Botanical Corner Arrangement
 * sculpted specifically for the Double Palace Doors (Image 1 reference)
 * in strict White & Antique Gold (#FFFFFF, #FFFCF7, #F5EBD4, #E8D5A3, #C6A15B).
 */
export const EmbossedDoorFloral: React.FC<
  FloralProps & { corner: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' }
> = ({ corner, className = '', style }) => {
  const uid = useId().replace(/:/g, '');
  const shadowId = `${uid}-sh`;
  const roseOuter = `${uid}-ro`;
  const roseInner = `${uid}-ri`;
  const leafGold = `${uid}-lg`;
  const leafCream = `${uid}-lc`;

  const transformMap: Record<string, string> = {
    'top-left': 'none',
    'top-right': 'scaleX(-1)',
    'bottom-left': 'scaleY(-1)',
    'bottom-right': 'scale(-1, -1)',
  };

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 260 340"
      fill="none"
      className={className}
      style={{
        transform: transformMap[corner],
        ...style,
      }}
    >
      <defs>
        <filter id={shadowId} x="-15%" y="-15%" width="135%" height="135%">
          <feDropShadow
            dx="3"
            dy="5"
            stdDeviation="4"
            floodColor="#9e8250"
            floodOpacity="0.28"
          />
        </filter>
        <radialGradient id={roseOuter} cx="34%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="56%" stopColor="#fffaf0" />
          <stop offset="86%" stopColor="#efe0bf" />
          <stop offset="100%" stopColor="#d8bc84" />
        </radialGradient>
        <radialGradient id={roseInner} cx="42%" cy="36%" r="65%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="60%" stopColor="#f5e6c8" />
          <stop offset="100%" stopColor="#c6a15b" />
        </radialGradient>
        <linearGradient id={leafGold} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#efe2c4" />
          <stop offset="52%" stopColor="#c6a15b" />
          <stop offset="100%" stopColor="#9c7a38" />
        </linearGradient>
        <linearGradient id={leafCream} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="65%" stopColor="#f6ebd3" />
          <stop offset="100%" stopColor="#dec796" />
        </linearGradient>
      </defs>

      <g filter={`url(#${shadowId})`}>
        {/* Flowing embossed branches */}
        <path
          d="M8 14C78 52 132 108 164 194C182 240 162 288 128 326"
          stroke={`url(#${leafGold})`}
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          d="M52 44C128 36 196 58 244 102"
          stroke={`url(#${leafGold})`}
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d="M36 112C34 188 54 258 98 308"
          stroke={`url(#${leafGold})`}
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Sculpted antique-gold & ivory leaves */}
        <path
          d="M118 46C146 22 182 24 202 48C172 64 140 62 118 46Z"
          fill={`url(#${leafGold})`}
          stroke="#fffcf7"
          strokeWidth="0.6"
        />
        <path
          d="M44 166C18 192 20 226 42 252C62 224 62 192 44 166Z"
          fill={`url(#${leafGold})`}
          stroke="#fffcf7"
          strokeWidth="0.6"
        />
        <path
          d="M136 128C174 114 212 126 230 156C194 166 158 156 136 128Z"
          fill={`url(#${leafCream})`}
          stroke="#c6a15b"
          strokeWidth="0.7"
        />
        <path
          d="M82 224C116 218 146 238 156 268C124 268 98 252 82 224Z"
          fill={`url(#${leafCream})`}
          stroke="#c6a15b"
          strokeWidth="0.7"
        />

        {/* Embossed fern-like cream sprigs */}
        {[
          [166, 62, -25],
          [190, 74, -12],
          [212, 88, 6],
          [56, 248, 42],
          [74, 272, 56],
          [94, 294, 70],
        ].map(([x, y, rot], idx) => (
          <ellipse
            key={idx}
            cx={x}
            cy={y}
            rx="15"
            ry="5.5"
            transform={`rotate(${rot} ${x} ${y})`}
            fill={`url(#${leafCream})`}
            stroke="#d8bc84"
            strokeWidth="0.6"
          />
        ))}

        {/* Large Sculpted White Garden Rose #1 */}
        <g transform="translate(86 112)">
          <circle r="54" fill={`url(#${roseOuter})`} opacity="0.55" />
          {[0, 51, 102, 153, 204, 255, 306].map((deg) => (
            <ellipse
              key={deg}
              cx="0"
              cy="-30"
              rx="25"
              ry="22"
              transform={`rotate(${deg})`}
              fill={`url(#${roseOuter})`}
              stroke="#c6a15b"
              strokeWidth="0.65"
            />
          ))}
          {[18, 90, 162, 234, 306].map((deg) => (
            <ellipse
              key={deg}
              cx="0"
              cy="-17"
              rx="16"
              ry="14"
              transform={`rotate(${deg})`}
              fill={`url(#${roseInner})`}
              stroke="#c6a15b"
              strokeWidth="0.65"
            />
          ))}
          <circle cx="0" cy="0" r="11" fill={`url(#${roseInner})`} stroke="#b08d45" strokeWidth="0.8" />
          {/* Golden pearl stamens */}
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <circle
              key={deg}
              cx={Math.cos((deg * Math.PI) / 180) * 5.2}
              cy={Math.sin((deg * Math.PI) / 180) * 5.2}
              r="1.9"
              fill="#ffffff"
              stroke="#b08d45"
              strokeWidth="0.5"
            />
          ))}
          <circle cx="0" cy="0" r="2.6" fill="#e8d5a3" stroke="#b08d45" strokeWidth="0.6" />
        </g>

        {/* Secondary Ivory Rose #2 */}
        <g transform="translate(24 38) scale(0.76)">
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <ellipse
              key={deg}
              cx="0"
              cy="-22"
              rx="18"
              ry="17"
              transform={`rotate(${deg})`}
              fill={`url(#${roseOuter})`}
              stroke="#c6a15b"
              strokeWidth="0.65"
            />
          ))}
          <circle cx="0" cy="0" r="10" fill={`url(#${roseInner})`} stroke="#b08d45" strokeWidth="0.7" />
          <circle cx="0" cy="0" r="4" fill="#ffffff" stroke="#c6a15b" strokeWidth="0.7" />
        </g>

        {/* Small Delicate Blossoms & Buds */}
        <g transform="translate(174 176) scale(0.62)">
          {[0, 72, 144, 216, 288].map((deg) => (
            <ellipse
              key={deg}
              cx="0"
              cy="-14"
              rx="8"
              ry="13"
              transform={`rotate(${deg})`}
              fill={`url(#${roseOuter})`}
              stroke="#c6a15b"
              strokeWidth="0.7"
            />
          ))}
          <circle cx="0" cy="0" r="5" fill="#e8d5a3" stroke="#b08d45" strokeWidth="0.8" />
        </g>

        {[
          [224, 114, 4.4],
          [238, 128, 3.2],
          [148, 260, 4.2],
          [134, 286, 3.4],
          [116, 314, 4.6],
          [78, 194, 3.5],
        ].map(([cx, cy, r], i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={r}
            fill="#ffffff"
            stroke="#c6a15b"
            strokeWidth="0.85"
          />
        ))}
      </g>
    </svg>
  );
};

/**
 * Filigree botanical crown bursting gracefully behind the oval "Tap to Open" cameo.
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
        <filter id={shId} x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="1" dy="3" stdDeviation="3" floodColor="#9e8250" floodOpacity="0.25" />
        </filter>
        <linearGradient id={leafId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="65%" stopColor="#f5ebd4" />
          <stop offset="100%" stopColor="#d2b475" />
        </linearGradient>
      </defs>
      <g filter={`url(#${shId})`}>
        {[
          [158, 52, 24, 26, 8],
          [184, 78, 34, 24, 9],
          [198, 114, 52, 24, 9],
          [194, 154, 72, 22, 8],
          [174, 192, 98, 22, 8],
          [102, 228, 204, 24, 8],
          [76, 198, 218, 24, 8],
          [62, 162, 236, 22, 8],
          [66, 122, 256, 22, 8],
          [88, 86, 282, 20, 7],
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
          [136, 24, 4],
          [206, 62, 3.6],
          [222, 134, 3.8],
          [56, 140, 3.8],
          [94, 248, 4],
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
 * High-detail 3D-shaded White & Antique Gold Botanical Arrangements for the main invitation.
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
  const petalWhite = `${uid}-pw`;
  const petalIvory = `${uid}-pi`;
  const goldLeaf = `${uid}-gl`;
  const pearlGold = `${uid}-pg`;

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
          <filter id={shId} x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="2" dy="4" stdDeviation="3" floodColor="#a88b55" floodOpacity="0.22" />
          </filter>
          <radialGradient id={petalWhite} cx="35%" cy="30%" r="72%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="68%" stopColor="#fffcf7" />
            <stop offset="100%" stopColor="#f5ebd4" />
          </radialGradient>
          <radialGradient id={petalIvory} cx="40%" cy="35%" r="68%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="65%" stopColor="#f5ebd4" />
            <stop offset="100%" stopColor="#e8d5a3" />
          </radialGradient>
          <linearGradient id={goldLeaf} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f5ebd4" />
            <stop offset="50%" stopColor="#c6a15b" />
            <stop offset="100%" stopColor="#b08d45" />
          </linearGradient>
          <radialGradient id={pearlGold} cx="32%" cy="28%" r="70%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="65%" stopColor="#f5ebd4" />
            <stop offset="100%" stopColor="#c6a15b" />
          </radialGradient>
        </defs>

        <g filter={`url(#${shId})`}>
          <path
            d="M18 228C48 164 88 112 152 62C176 44 196 34 212 28"
            stroke={`url(#${goldLeaf})`}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M84 128C118 122 150 132 178 156"
            stroke={`url(#${goldLeaf})`}
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path
            d="M52 178C34 150 42 126 68 116C74 142 66 164 52 178Z"
            fill={`url(#${goldLeaf})`}
            opacity="0.78"
          />
          <path
            d="M128 84C138 56 160 44 188 48C172 72 150 84 128 84Z"
            fill={`url(#${goldLeaf})`}
            opacity="0.72"
          />

          <g transform="translate(88 124) rotate(-12)">
            <ellipse cx="0" cy="-20" rx="13" ry="18" fill={`url(#${petalWhite})`} stroke="#c6a15b" strokeWidth="0.7" />
            <ellipse cx="-20" cy="-4" rx="18" ry="11" transform="rotate(-14 -20 -4)" fill={`url(#${petalWhite})`} stroke="#c6a15b" strokeWidth="0.7" />
            <ellipse cx="20" cy="-4" rx="18" ry="11" transform="rotate(14 20 -4)" fill={`url(#${petalWhite})`} stroke="#c6a15b" strokeWidth="0.7" />
            <ellipse cx="-12" cy="18" rx="11" ry="16" transform="rotate(28 -12 18)" fill={`url(#${petalIvory})`} stroke="#c6a15b" strokeWidth="0.7" />
            <ellipse cx="12" cy="18" rx="11" ry="16" transform="rotate(-28 12 18)" fill={`url(#${petalIvory})`} stroke="#c6a15b" strokeWidth="0.7" />
            <circle cx="0" cy="2" r="7" fill={`url(#${pearlGold})`} stroke="#b08d45" strokeWidth="0.8" />
          </g>

          <g transform="translate(154 74) rotate(18) scale(0.76)">
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <path
                key={deg}
                d="M0 0C-8 -16 -6 -30 0 -36C6 -30 8 -16 0 0Z"
                transform={`rotate(${deg})`}
                fill={`url(#${petalWhite})`}
                stroke="#c6a15b"
                strokeWidth="0.7"
              />
            ))}
            <circle cx="0" cy="0" r="4.5" fill="#c6a15b" />
          </g>

          {[
            [148, 134, 4.5],
            [164, 146, 3.8],
            [176, 132, 4.2],
            [184, 152, 3.2],
            [40, 206, 4],
            [56, 218, 3.2],
          ].map(([cx, cy, r], i) => (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r={r}
              fill="#ffffff"
              stroke="#e8d5a3"
              strokeWidth="0.9"
            />
          ))}
        </g>
      </svg>
    );
  }

  if (variant === 'right-arching') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 240 440"
        fill="none"
        className={className}
        style={style}
      >
        <defs>
          <filter id={shId} x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="2" dy="4" stdDeviation="3.5" floodColor="#a88b55" floodOpacity="0.22" />
          </filter>
          <radialGradient id={petalWhite} cx="35%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="62%" stopColor="#fffcf7" />
            <stop offset="100%" stopColor="#f5ebd4" />
          </radialGradient>
          <radialGradient id={petalIvory} cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="60%" stopColor="#f5ebd4" />
            <stop offset="100%" stopColor="#e8d5a3" />
          </radialGradient>
          <linearGradient id={goldLeaf} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f5ebd4" />
            <stop offset="48%" stopColor="#c6a15b" />
            <stop offset="100%" stopColor="#b08d45" />
          </linearGradient>
          <radialGradient id={pearlGold} cx="32%" cy="28%" r="70%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="60%" stopColor="#f5ebd4" />
            <stop offset="100%" stopColor="#c6a15b" />
          </radialGradient>
        </defs>

        <g filter={`url(#${shId})`}>
          <path
            d="M225 20C162 66 132 140 146 222C156 286 190 348 224 410"
            stroke={`url(#${goldLeaf})`}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M148 148C112 132 76 144 50 174"
            stroke={`url(#${goldLeaf})`}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M158 256C110 262 74 290 54 334"
            stroke={`url(#${goldLeaf})`}
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <path
            d="M174 88C144 74 120 82 108 104C132 114 156 108 174 88Z"
            fill={`url(#${goldLeaf})`}
            opacity="0.78"
          />
          <path
            d="M142 198C112 184 82 196 72 222C100 228 128 218 142 198Z"
            fill={`url(#${goldLeaf})`}
            opacity="0.72"
          />
          <path
            d="M188 314C158 318 134 340 128 366C156 362 178 342 188 314Z"
            fill={`url(#${goldLeaf})`}
            opacity="0.78"
          />

          <g transform="translate(152 132) rotate(-14)">
            <circle r="46" fill={`url(#${petalWhite})`} opacity="0.65" />
            {[0, 72, 144, 216, 288].map((deg) => (
              <ellipse
                key={deg}
                cx="0"
                cy="-23"
                rx="22"
                ry="19"
                transform={`rotate(${deg})`}
                fill={`url(#${petalWhite})`}
                stroke="#c6a15b"
                strokeWidth="0.65"
              />
            ))}
            {[24, 144, 264].map((deg) => (
              <ellipse
                key={deg}
                cx="0"
                cy="-11"
                rx="14"
                ry="11"
                transform={`rotate(${deg})`}
                fill={`url(#${petalIvory})`}
                stroke="#c6a15b"
                strokeWidth="0.6"
              />
            ))}
            <circle cx="0" cy="0" r="7.5" fill={`url(#${petalIvory})`} stroke="#b08d45" strokeWidth="0.8" />
            <circle cx="0" cy="0" r="3.4" fill={`url(#${pearlGold})`} />
          </g>

          <g transform="translate(72 168) scale(0.88)">
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <ellipse
                key={deg}
                cx="0"
                cy="-14"
                rx="7"
                ry="13"
                transform={`rotate(${deg})`}
                fill={`url(#${petalWhite})`}
                stroke="#c6a15b"
                strokeWidth="0.6"
              />
            ))}
            <circle cx="0" cy="0" r="5" fill={`url(#${pearlGold})`} stroke="#b08d45" strokeWidth="0.75" />
          </g>

          <g transform="translate(158 272) rotate(16) scale(0.84)">
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <ellipse
                key={deg}
                cx="0"
                cy="-16"
                rx="12"
                ry="15"
                transform={`rotate(${deg})`}
                fill={`url(#${petalWhite})`}
                stroke="#c6a15b"
                strokeWidth="0.6"
              />
            ))}
            <circle cx="0" cy="0" r="9" fill={`url(#${petalIvory})`} stroke="#b08d45" strokeWidth="0.7" />
            <circle cx="0" cy="0" r="3.8" fill={`url(#${pearlGold})`} />
          </g>

          {[
            [52, 192, 4],
            [46, 208, 3.2],
            [64, 326, 4.5],
            [82, 338, 3.4],
            [110, 52, 3.8],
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
  }

  if (variant === 'corner-bloom') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 190 190"
        fill="none"
        className={className}
        style={style}
      >
        <defs>
          <filter id={shId} x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="2" dy="3" stdDeviation="2.8" floodColor="#a88b55" floodOpacity="0.22" />
          </filter>
          <radialGradient id={petalWhite} cx="35%" cy="30%" r="72%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="65%" stopColor="#fffcf7" />
            <stop offset="100%" stopColor="#f5ebd4" />
          </radialGradient>
          <radialGradient id={petalIvory} cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#e8d5a3" />
          </radialGradient>
          <linearGradient id={goldLeaf} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f5ebd4" />
            <stop offset="55%" stopColor="#c6a15b" />
            <stop offset="100%" stopColor="#b08d45" />
          </linearGradient>
          <radialGradient id={pearlGold} cx="30%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="62%" stopColor="#f5ebd4" />
            <stop offset="100%" stopColor="#c6a15b" />
          </radialGradient>
        </defs>

        <g filter={`url(#${shId})`}>
          <path
            d="M14 156C22 96 54 56 112 28C136 18 156 16 174 18"
            stroke={`url(#${goldLeaf})`}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M44 108C74 100 96 80 112 56"
            stroke={`url(#${goldLeaf})`}
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path
            d="M28 86C22 60 32 42 54 34C56 54 46 72 28 86Z"
            fill={`url(#${goldLeaf})`}
            opacity="0.76"
          />
          <path
            d="M86 44C94 22 112 14 134 18C122 36 104 44 86 44Z"
            fill={`url(#${goldLeaf})`}
            opacity="0.72"
          />

          <g transform="translate(58 58)">
            {[0, 72, 144, 216, 288].map((deg) => (
              <ellipse
                key={deg}
                cx="0"
                cy="-17"
                rx="14"
                ry="16"
                transform={`rotate(${deg})`}
                fill={`url(#${petalWhite})`}
                stroke="#c6a15b"
                strokeWidth="0.65"
              />
            ))}
            {[36, 156, 276].map((deg) => (
              <ellipse
                key={deg}
                cx="0"
                cy="-8.5"
                rx="9.5"
                ry="8.5"
                transform={`rotate(${deg})`}
                fill={`url(#${petalIvory})`}
                stroke="#c6a15b"
                strokeWidth="0.6"
              />
            ))}
            <circle cx="0" cy="0" r="4.8" fill={`url(#${pearlGold})`} stroke="#b08d45" strokeWidth="0.7" />
          </g>

          <g transform="translate(118 34) scale(0.72)">
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <ellipse
                key={deg}
                cx="0"
                cy="-13"
                rx="7"
                ry="12"
                transform={`rotate(${deg})`}
                fill={`url(#${petalWhite})`}
                stroke="#c6a15b"
                strokeWidth="0.7"
              />
            ))}
            <circle cx="0" cy="0" r="4.8" fill={`url(#${pearlGold})`} />
          </g>

          <circle cx="26" cy="122" r="4" fill="#ffffff" stroke="#c6a15b" strokeWidth="0.8" />
          <circle cx="92" cy="80" r="3.2" fill="#ffffff" stroke="#c6a15b" strokeWidth="0.8" />
          <circle cx="152" cy="24" r="3.6" fill="#ffffff" stroke="#c6a15b" strokeWidth="0.8" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 240 450"
      fill="none"
      className={className}
      style={style}
    >
      <defs>
        <filter id={shId} x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="2" dy="4" stdDeviation="3.5" floodColor="#a88b55" floodOpacity="0.22" />
        </filter>
        <radialGradient id={petalWhite} cx="35%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="60%" stopColor="#fffcf7" />
          <stop offset="100%" stopColor="#f5ebd4" />
        </radialGradient>
        <radialGradient id={petalIvory} cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="60%" stopColor="#f5ebd4" />
          <stop offset="100%" stopColor="#e8d5a3" />
        </radialGradient>
        <linearGradient id={goldLeaf} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f5ebd4" />
          <stop offset="50%" stopColor="#c6a15b" />
          <stop offset="100%" stopColor="#b08d45" />
        </linearGradient>
        <radialGradient id={pearlGold} cx="32%" cy="28%" r="70%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="58%" stopColor="#f5ebd4" />
          <stop offset="100%" stopColor="#c6a15b" />
        </radialGradient>
      </defs>

      <g filter={`url(#${shId})`}>
        <path
          d="M16 18C68 78 96 148 82 232C70 300 36 364 14 432"
          stroke={`url(#${goldLeaf})`}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M78 142C122 132 160 152 184 188"
          stroke={`url(#${goldLeaf})`}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M72 264C118 272 148 298 168 336"
          stroke={`url(#${goldLeaf})`}
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <path
          d="M44 74C74 58 102 68 114 92C86 102 60 94 44 74Z"
          fill={`url(#${goldLeaf})`}
          opacity="0.76"
        />
        <path
          d="M84 198C118 184 146 196 156 222C126 228 100 218 84 198Z"
          fill={`url(#${goldLeaf})`}
          opacity="0.72"
        />
        <path
          d="M42 332C76 328 104 348 110 376C80 374 56 358 42 332Z"
          fill={`url(#${goldLeaf})`}
          opacity="0.78"
        />

        <g transform="translate(86 138) rotate(12)">
          <circle r="46" fill={`url(#${petalWhite})`} opacity="0.65" />
          {[0, 72, 144, 216, 288].map((deg) => (
            <ellipse
              key={deg}
              cx="0"
              cy="-23"
              rx="22"
              ry="19"
              transform={`rotate(${deg})`}
              fill={`url(#${petalWhite})`}
              stroke="#c6a15b"
              strokeWidth="0.65"
            />
          ))}
          {[24, 144, 264].map((deg) => (
            <ellipse
              key={deg}
              cx="0"
              cy="-11"
              rx="14"
              ry="11"
              transform={`rotate(${deg})`}
              fill={`url(#${petalIvory})`}
              stroke="#c6a15b"
              strokeWidth="0.6"
            />
          ))}
          <circle cx="0" cy="0" r="7.5" fill={`url(#${petalIvory})`} stroke="#b08d45" strokeWidth="0.8" />
          <circle cx="0" cy="0" r="3.4" fill={`url(#${pearlGold})`} />
        </g>

        <g transform="translate(158 178) scale(0.86)">
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <ellipse
              key={deg}
              cx="0"
              cy="-14"
              rx="7"
              ry="13"
              transform={`rotate(${deg})`}
              fill={`url(#${petalWhite})`}
              stroke="#c6a15b"
              strokeWidth="0.6"
            />
          ))}
          <circle cx="0" cy="0" r="5" fill={`url(#${pearlGold})`} stroke="#b08d45" strokeWidth="0.75" />
        </g>

        <g transform="translate(76 274) rotate(-18) scale(0.84)">
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <ellipse
              key={deg}
              cx="0"
              cy="-17"
              rx="12"
              ry="15"
              transform={`rotate(${deg})`}
              fill={`url(#${petalWhite})`}
              stroke="#c6a15b"
              strokeWidth="0.6"
            />
          ))}
          <circle cx="0" cy="0" r="8.5" fill={`url(#${petalIvory})`} stroke="#b08d45" strokeWidth="0.7" />
          <circle cx="0" cy="0" r="3.8" fill={`url(#${pearlGold})`} />
        </g>

        {[
          [176, 200, 4.2],
          [184, 216, 3],
          [152, 326, 4.5],
          [168, 340, 3.3],
          [118, 54, 3.6],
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
        strokeWidth="1.5"
        opacity="0.88"
      />
      <path
        d="M80 8C160 44 260 44 340 16C420 44 520 44 600 8"
        stroke="rgba(198, 161, 91, 0.5)"
        strokeWidth="1"
      />

      {[120, 180, 240, 340, 440, 500, 560].map((x, i) => {
        const y = x === 340 ? 28 : i % 2 === 0 ? 52 : 62;
        return (
          <g key={x} transform={`translate(${x} ${y})`}>
            <line x1="0" y1="-16" x2="0" y2="10" stroke="#c6a15b" strokeWidth="0.9" opacity="0.75" />
            <circle cx="0" cy="12" r={x === 340 ? 6 : 4.2} fill={`url(#${pearlId})`} stroke="#b08d45" strokeWidth="0.6" />
          </g>
        );
      })}

      <g transform="translate(340 18)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-10"
            rx="5.5"
            ry="9"
            transform={`rotate(${deg})`}
            fill={`url(#${petalId})`}
            stroke="#c6a15b"
            strokeWidth="0.65"
          />
        ))}
        <circle cx="0" cy="0" r="4" fill={`url(#${pearlId})`} stroke="#b08d45" strokeWidth="0.7" />
      </g>
    </svg>
  );
};
