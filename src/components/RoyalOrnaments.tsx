import React from 'react';

export const GoldPearlDivider: React.FC<{ compact?: boolean }> = ({
  compact = false,
}) => (
  <div
    aria-hidden="true"
    style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: compact ? '0.6rem' : '0.85rem',
      margin: compact ? '0.9rem auto' : '1.35rem auto',
      width: compact ? 'min(100%, 240px)' : 'min(100%, 320px)',
    }}
  >
    <span
      style={{
        flex: 1,
        height: '1px',
        background:
          'linear-gradient(90deg, transparent 0%, rgba(198, 161, 91, 0.9) 100%)',
      }}
    />
    <span className="pearl-dot" />
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      style={{ flexShrink: 0 }}
    >
      <path
        d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z"
        stroke="#c6a15b"
        strokeWidth="1.3"
        fill="rgba(245, 235, 212, 0.72)"
      />
      <circle cx="12" cy="12" r="2.3" fill="#ffffff" stroke="#b08d45" />
    </svg>
    <span className="pearl-dot" />
    <span
      style={{
        flex: 1,
        height: '1px',
        background:
          'linear-gradient(90deg, rgba(198, 161, 91, 0.9) 0%, transparent 100%)',
      }}
    />
  </div>
);

export const RoyalPalaceArchCrown: React.FC = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 420 74"
    fill="none"
    style={{
      width: 'min(82%, 340px)',
      margin: '0 auto 0.5rem',
      display: 'block',
    }}
  >
    <path
      d="M24 64C76 64 114 36 154 24C178 17 196 16 210 6C224 16 242 17 266 24C306 36 344 64 396 64"
      stroke="#c6a15b"
      strokeWidth="1.4"
    />
    <path
      d="M52 64C98 62 132 42 164 32C184 26 200 24 210 16C220 24 236 26 256 32C288 42 322 62 368 64"
      stroke="rgba(198, 161, 91, 0.55)"
      strokeWidth="0.9"
      strokeDasharray="3 3"
    />
    {/* Central Kalash / Palace Finial */}
    <circle cx="210" cy="6" r="3.5" fill="#ffffff" stroke="#b08d45" strokeWidth="1.1" />
    <circle cx="154" cy="24" r="2.4" fill="#f5ebd4" stroke="#c6a15b" />
    <circle cx="266" cy="24" r="2.4" fill="#f5ebd4" stroke="#c6a15b" />
  </svg>
);

export const PalaceMandalaCorner: React.FC<{
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  size?: number;
}> = ({ position = 'top-left', size = 90 }) => {
  const transforms: Record<string, string> = {
    'top-left': 'none',
    'top-right': 'scaleX(-1)',
    'bottom-left': 'scaleY(-1)',
    'bottom-right': 'scale(-1, -1)',
  };
  const pos: Record<string, React.CSSProperties> = {
    'top-left': { top: '12px', left: '12px' },
    'top-right': { top: '12px', right: '12px' },
    'bottom-left': { bottom: '12px', left: '12px' },
    'bottom-right': { bottom: '12px', right: '12px' },
  };

  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 110 110"
      fill="none"
      style={{
        position: 'absolute',
        pointerEvents: 'none',
        opacity: 0.52,
        transform: transforms[position],
        ...pos[position],
      }}
    >
      {/* Jaali lattice & lotus mandala */}
      <path
        d="M8 8C48 8 82 38 82 82M8 8C8 48 38 82 82 82"
        stroke="#c6a15b"
        strokeWidth="1.1"
      />
      <path
        d="M8 8C30 8 48 26 48 48C26 48 8 30 8 8Z"
        stroke="#c6a15b"
        strokeWidth="1"
        fill="rgba(245, 235, 212, 0.35)"
      />
      <path
        d="M16 58C28 58 38 68 38 80M58 16C58 28 68 38 80 38"
        stroke="#b08d45"
        strokeWidth="0.9"
      />
      <path d="M18 18L36 36M28 14L42 28M14 28L28 42" stroke="#c6a15b" strokeWidth="0.7" opacity="0.7" />
      <circle cx="8" cy="8" r="3.2" fill="#c6a15b" />
      <circle cx="56" cy="56" r="2.4" fill="#e8d5a3" stroke="#b08d45" strokeWidth="0.8" />
    </svg>
  );
};

export const GoldenDiyaAccent: React.FC<{ size?: number }> = ({ size = 44 }) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 64 64" fill="none">
    <defs>
      <radialGradient id="diyaGlowGold" cx="50%" cy="35%" r="55%">
        <stop offset="0%" stopColor="#fff9df" />
        <stop offset="48%" stopColor="#e8c373" />
        <stop offset="100%" stopColor="rgba(232, 213, 163, 0)" />
      </radialGradient>
      <linearGradient id="diyaBowlGold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#f5ebd4" />
        <stop offset="50%" stopColor="#c6a15b" />
        <stop offset="100%" stopColor="#b08d45" />
      </linearGradient>
    </defs>
    <circle cx="32" cy="22" r="18" fill="url(#diyaGlowGold)" />
    <path
      d="M32 11C35.5 17 37 21 37 24.5C37 27.6 34.8 30 32 30C29.2 30 27 27.6 27 24.5C27 21 28.5 17 32 11Z"
      fill="#f3c96b"
      stroke="#b08d45"
      strokeWidth="0.9"
    />
    <path
      d="M32 17C33.6 20 34.4 22.4 34.4 24.2C34.4 25.8 33.3 27 32 27C30.7 27 29.6 25.8 29.6 24.2C29.6 22.4 30.4 20 32 17Z"
      fill="#ffffff"
    />
    <path
      d="M14 36C14 44.5 22 50 32 50C42 50 50 44.5 50 36C44 38.5 38 39 32 39C26 39 20 38.5 14 36Z"
      fill="url(#diyaBowlGold)"
      stroke="#b08d45"
      strokeWidth="1"
    />
    <path d="M22 50H42L39 54H25L22 50Z" fill="#b08d45" />
  </svg>
);

export const PalaceLanternIcon: React.FC<{ size?: number }> = ({ size = 42 }) => (
  <svg aria-hidden="true" width={size} height={size * 1.45} viewBox="0 0 48 70" fill="none">
    <line x1="24" y1="0" x2="24" y2="12" stroke="#c6a15b" strokeWidth="1.4" />
    <path d="M16 18L24 11L32 18H16Z" fill="#f5ebd4" stroke="#c6a15b" strokeWidth="1" />
    <rect
      x="15"
      y="18"
      width="18"
      height="26"
      rx="4"
      fill="rgba(255, 250, 232, 0.92)"
      stroke="#c6a15b"
      strokeWidth="1.2"
    />
    <path d="M24 23C26.5 27 27.5 30 27.5 32.5C27.5 34.6 25.9 36 24 36C22.1 36 20.5 34.6 20.5 32.5C20.5 30 21.5 27 24 23Z" fill="#f0c363" />
    <path d="M16 44H32L24 52L16 44Z" fill="#c6a15b" />
    <circle cx="24" cy="57" r="2.6" fill="#ffffff" stroke="#c6a15b" strokeWidth="0.9" />
  </svg>
);

export const MoonlitBowEmblem: React.FC = () => (
  <svg
    aria-hidden="true"
    width="164"
    height="96"
    viewBox="0 0 180 104"
    fill="none"
    className="animate-bow-glow"
  >
    <defs>
      <linearGradient id="ribbonSilk" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="45%" stopColor="#f5ebd4" />
        <stop offset="100%" stopColor="#e8d5a3" />
      </linearGradient>
      <radialGradient id="broochPearl" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="60%" stopColor="#f5ebd4" />
        <stop offset="100%" stopColor="#c6a15b" />
      </radialGradient>
    </defs>
    <path
      d="M84 54C70 72 52 86 32 96C46 92 60 88 74 72"
      stroke="url(#ribbonSilk)"
      strokeWidth="7"
      strokeLinecap="round"
      opacity="0.9"
    />
    <path
      d="M96 54C110 72 128 86 148 96C134 92 120 88 106 72"
      stroke="url(#ribbonSilk)"
      strokeWidth="7"
      strokeLinecap="round"
      opacity="0.9"
    />
    <path
      d="M84 48C58 20 18 18 18 44C18 64 56 62 84 50Z"
      fill="url(#ribbonSilk)"
      stroke="#c6a15b"
      strokeWidth="1.4"
    />
    <path
      d="M96 48C122 20 162 18 162 44C162 64 124 62 96 50Z"
      fill="url(#ribbonSilk)"
      stroke="#c6a15b"
      strokeWidth="1.4"
    />
    <circle cx="90" cy="49" r="13" fill="url(#broochPearl)" stroke="#c6a15b" strokeWidth="2" />
    <circle cx="90" cy="49" r="8" stroke="#e8d5a3" strokeWidth="0.9" />
  </svg>
);

export const HouseCrestIcon: React.FC = () => (
  <svg
    aria-hidden="true"
    width="62"
    height="62"
    viewBox="0 0 64 64"
    fill="none"
    style={{ margin: '0 auto 0.85rem' }}
  >
    <circle
      cx="32"
      cy="32"
      r="29"
      stroke="#c6a15b"
      strokeWidth="1.3"
      fill="rgba(245, 235, 212, 0.45)"
    />
    <circle cx="32" cy="32" r="24" stroke="rgba(198, 161, 91, 0.55)" strokeWidth="0.9" />
    <path
      d="M18 33L32 20L46 33"
      stroke="#b08d45"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M22 31V44H42V31"
      stroke="#b08d45"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M29 44V36C29 34.3431 30.3431 33 32 33C33.6569 33 35 34.3431 35 36V44"
      stroke="#c6a15b"
      strokeWidth="1.5"
    />
    <circle cx="32" cy="14" r="2.2" fill="#c6a15b" />
  </svg>
);

export const SectionFlowConnector: React.FC = () => (
  <div className="section-connector" aria-hidden="true">
    <svg width="260" height="38" viewBox="0 0 260 38" fill="none">
      <line x1="16" y1="12" x2="112" y2="12" stroke="rgba(198, 161, 91, 0.55)" strokeWidth="1" />
      <path
        d="M130 16.5C128.4 15.1 125.5 13 125.5 10.6C125.5 9.1 126.7 8 128.1 8C129 8 129.6 8.5 130 9.1C130.4 8.5 131 8 131.9 8C133.3 8 134.5 9.1 134.5 10.6C134.5 13 131.6 15.1 130 16.5Z"
        fill="#c6a15b"
      />
      <line x1="148" y1="12" x2="244" y2="12" stroke="rgba(198, 161, 91, 0.55)" strokeWidth="1" />
      <path
        d="M24 30C68 24 98 34 130 29C162 24 192 34 236 29"
        stroke="rgba(198, 161, 91, 0.35)"
        strokeWidth="0.9"
      />
    </svg>
  </div>
);

export const PearlBlossomCluster: React.FC<{
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  size?: number;
}> = ({ position = 'top-left', size = 86 }) => {
  const posStyles: Record<string, React.CSSProperties> = {
    'top-left': { top: '-10px', left: '-10px', transform: 'rotate(0deg)' },
    'top-right': { top: '-10px', right: '-10px', transform: 'scaleX(-1)' },
    'bottom-left': { bottom: '-10px', left: '-10px', transform: 'scaleY(-1)' },
    'bottom-right': {
      bottom: '-10px',
      right: '-10px',
      transform: 'scale(-1, -1)',
    },
  };

  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      style={{
        position: 'absolute',
        pointerEvents: 'none',
        zIndex: 2,
        opacity: 0.94,
        ...posStyles[position],
      }}
    >
      <path
        d="M14 96C18 62 34 38 66 22C78 16 92 14 106 16"
        stroke="#c6a15b"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.75"
      />
      <g transform="translate(36 36)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-12"
            rx="6"
            ry="11"
            transform={`rotate(${deg})`}
            fill="#fffcf7"
            stroke="#c6a15b"
            strokeWidth="0.6"
          />
        ))}
        <circle cx="0" cy="0" r="4.8" fill="#f5ebd4" stroke="#b08d45" strokeWidth="0.8" />
      </g>
      <circle cx="20" cy="64" r="3.4" fill="#ffffff" stroke="#c6a15b" strokeWidth="0.7" />
      <circle cx="92" cy="18" r="3" fill="#ffffff" stroke="#c6a15b" strokeWidth="0.7" />
    </svg>
  );
};
