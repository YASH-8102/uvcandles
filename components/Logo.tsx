"use client";

export function HeartFlameLogo({
  className = "",
  size = "default",
}: {
  className?: string;
  size?: "small" | "default" | "large";
}) {
  const sizes = {
    small: { width: 120, height: 60 },
    default: { width: 180, height: 90 },
    large: { width: 260, height: 130 },
  };
  const { width, height } = sizes[size];

  return (
    <svg
      viewBox="0 0 260 130"
      width={width}
      height={height}
      className={className}
      aria-label="UV Candles"
    >
      <defs>
        <linearGradient id="heartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#C46B84" />
          <stop offset="100%" stopColor="#F2C4CE" />
        </linearGradient>
      </defs>
      {/* Heart flame */}
      <path
        d="M130 28 C130 18, 140 10, 145 10 C152 10, 156 16, 156 22 C156 30, 130 42, 130 42 C130 42, 104 30, 104 22 C104 16, 108 10, 115 10 C120 10, 130 18, 130 28Z"
        fill="url(#heartGrad)"
      />
      {/* U */}
      <text
        x="100"
        y="82"
        fontFamily="'DM Serif Display', serif"
        fontSize="48"
        fill="#3D3535"
        textAnchor="middle"
        letterSpacing="4"
      >
        U
      </text>
      {/* V */}
      <text
        x="160"
        y="82"
        fontFamily="'DM Serif Display', serif"
        fontSize="48"
        fill="#3D3535"
        textAnchor="middle"
        letterSpacing="4"
      >
        V
      </text>
      {/* Decorative dots */}
      <circle cx="70" cy="70" r="2.5" fill="#F2C4CE" />
      <circle cx="190" cy="70" r="2.5" fill="#F2C4CE" />
      {/* Tagline */}
      <text
        x="130"
        y="108"
        fontFamily="'Plus Jakarta Sans', sans-serif"
        fontSize="9"
        fill="#C46B84"
        textAnchor="middle"
        letterSpacing="4"
        fontWeight="500"
      >
        LITTLE JOYS, HANDCRAFTED
      </text>
    </svg>
  );
}

export function LoveSealLogo({
  className = "",
  size = 120,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <svg
      viewBox="0 0 200 200"
      width={size}
      height={size}
      className={className}
      aria-label="UV Candles Seal"
    >
      <defs>
        <linearGradient id="sealHeartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#C46B84" />
          <stop offset="100%" stopColor="#F2C4CE" />
        </linearGradient>
      </defs>
      {/* Outer circle */}
      <circle
        cx="100"
        cy="100"
        r="90"
        fill="none"
        stroke="#F2C4CE"
        strokeWidth="1.5"
      />
      {/* Inner dashed circle */}
      <circle
        cx="100"
        cy="100"
        r="78"
        fill="none"
        stroke="#F2C4CE"
        strokeWidth="0.8"
        strokeDasharray="4 3"
      />
      {/* Heart above UV */}
      <path
        d="M100 62 C100 55, 107 50, 111 50 C116 50, 119 54, 119 58 C119 64, 100 72, 100 72 C100 72, 81 64, 81 58 C81 54, 84 50, 89 50 C93 50, 100 55, 100 62Z"
        fill="url(#sealHeartGrad)"
      />
      {/* UV text */}
      <text
        x="100"
        y="108"
        fontFamily="'DM Serif Display', serif"
        fontSize="40"
        fill="#3D3535"
        textAnchor="middle"
        letterSpacing="6"
      >
        UV
      </text>
      {/* Curved text top */}
      <path id="topArc" d="M 30 100 A 70 70 0 0 1 170 100" fill="none" />
      <text
        fontFamily="'Plus Jakarta Sans', sans-serif"
        fontSize="8.5"
        fill="#8A7E7E"
        letterSpacing="3"
        fontWeight="500"
      >
        <textPath href="#topArc" startOffset="50%" textAnchor="middle">
          HANDCRAFTED WITH LOVE
        </textPath>
      </text>
      {/* Curved text bottom */}
      <path id="bottomArc" d="M 30 110 A 70 70 0 0 0 170 110" fill="none" />
      <text
        fontFamily="'Plus Jakarta Sans', sans-serif"
        fontSize="8.5"
        fill="#8A7E7E"
        letterSpacing="3"
        fontWeight="500"
      >
        <textPath href="#bottomArc" startOffset="50%" textAnchor="middle">
          SOY WAX CANDLES
        </textPath>
      </text>
      {/* Decorative dots at 3 and 9 o'clock */}
      <circle cx="192" cy="100" r="2.5" fill="#F2C4CE" />
      <circle cx="8" cy="100" r="2.5" fill="#F2C4CE" />
    </svg>
  );
}

export function HandwrittenLogo({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div className={`inline-flex flex-col items-center ${className}`}>
      <div className="relative">
        <span className="font-hand text-4xl font-semibold text-charcoal">
          UV Candles
        </span>
        <svg
          className="absolute -bottom-1 left-0 w-full"
          viewBox="0 0 200 8"
          fill="none"
        >
          <path
            d="M0 4 Q25 0, 50 4 T100 4 T150 4 T200 4"
            stroke="#C46B84"
            strokeWidth="1.5"
            fill="none"
          />
        </svg>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <span className="text-deep-rose text-xs">♥</span>
        <span className="font-sans text-[9px] font-medium uppercase tracking-[3px] text-warm-gray">
          Scent Your Space, Style Your Moments
        </span>
        <span className="text-deep-rose text-xs">♥</span>
      </div>
    </div>
  );
}

export function FaviconLogo() {
  return (
    <svg viewBox="0 0 32 32" width={32} height={32}>
      <defs>
        <linearGradient id="favHeartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#C46B84" />
          <stop offset="100%" stopColor="#F2C4CE" />
        </linearGradient>
      </defs>
      <path
        d="M16 8 C16 4, 20 1, 22.5 1 C25.5 1, 27.5 3.5, 27.5 6 C27.5 10, 16 16, 16 16 C16 16, 4.5 10, 4.5 6 C4.5 3.5, 6.5 1, 9.5 1 C12 1, 16 4, 16 8Z"
        fill="url(#favHeartGrad)"
      />
      <text
        x="16"
        y="27"
        fontFamily="'DM Serif Display', serif"
        fontSize="13"
        fill="#3D3535"
        textAnchor="middle"
        letterSpacing="2"
      >
        UV
      </text>
    </svg>
  );
}
