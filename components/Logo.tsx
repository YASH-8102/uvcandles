"use client";

export function BrandLogo({
  className = "",
  size = "default",
}: {
  className?: string;
  size?: "small" | "default" | "large";
}) {
  const sizes = {
    small: { width: 120, height: 65 },
    default: { width: 180, height: 95 },
    large: { width: 260, height: 135 },
  };
  const { width, height } = sizes[size];

  return (
    <svg
      viewBox="0 0 260 135"
      width={width}
      height={height}
      className={className}
      aria-label="UV Candles"
    >
      <defs>
        <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#C8860E" />
          <stop offset="100%" stopColor="#D4A24E" />
        </linearGradient>
        <linearGradient id="flameGrad" x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor="#C8860E" />
          <stop offset="50%" stopColor="#D4A24E" />
          <stop offset="100%" stopColor="#E8C890" />
        </linearGradient>
      </defs>
      {/* Flame */}
      <path
        d="M130 8 C130 8, 140 20, 140 28 C140 34, 136 38, 130 38 C124 38, 120 34, 120 28 C120 20, 130 8, 130 8Z"
        fill="url(#flameGrad)"
      />
      {/* U */}
      <text
        x="100"
        y="82"
        fontFamily="'DM Serif Display', serif"
        fontSize="48"
        fill="url(#goldGrad)"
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
        fill="url(#goldGrad)"
        textAnchor="middle"
        letterSpacing="4"
      >
        V
      </text>
      {/* Decorative dots */}
      <circle cx="70" cy="70" r="2.5" fill="#E8C890" />
      <circle cx="190" cy="70" r="2.5" fill="#E8C890" />
      {/* Tagline */}
      <text
        x="130"
        y="105"
        fontFamily="'Caveat', cursive"
        fontSize="14"
        fill="#C8860E"
        textAnchor="middle"
        letterSpacing="1"
      >
        Luxury in Every Flame
      </text>
      {/* Sub-text */}
      <text
        x="130"
        y="125"
        fontFamily="'Plus Jakarta Sans', sans-serif"
        fontSize="8"
        fill="#8A7E7E"
        textAnchor="middle"
        letterSpacing="3"
        fontWeight="500"
      >
        NATURAL SOY WAX CANDLES
      </text>
    </svg>
  );
}

export function NavLogo({ className = "" }: { className?: string }) {
  return (
    <div className={`inline-flex items-baseline gap-1 ${className}`}>
      <span className="text-xl text-amber-gold">🔥</span>
      <span className="font-serif text-xl text-amber-gold tracking-wide">UV</span>
      <span className="font-hand text-lg text-amber-gold">Candles</span>
    </div>
  );
}

export function FooterLogo({ className = "" }: { className?: string }) {
  return (
    <div className={`inline-flex flex-col ${className}`}>
      <div className="flex items-baseline gap-1">
        <span className="text-lg text-soft-gold">🔥</span>
        <span className="font-serif text-xl text-soft-gold tracking-wide">UV</span>
        <span className="font-hand text-lg text-soft-gold">Candles</span>
      </div>
      <span className="mt-1 font-hand text-sm text-pale-gold">Luxury in Every Flame</span>
    </div>
  );
}

export function FaviconLogo() {
  return (
    <svg viewBox="0 0 32 32" width={32} height={32}>
      <defs>
        <linearGradient id="favGoldGrad" x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor="#C8860E" />
          <stop offset="100%" stopColor="#D4A24E" />
        </linearGradient>
      </defs>
      {/* Flame */}
      <path
        d="M16 2 C16 2, 22 10, 22 14 C22 18, 19.5 20, 16 20 C12.5 20, 10 18, 10 14 C10 10, 16 2, 16 2Z"
        fill="url(#favGoldGrad)"
      />
      <text
        x="16"
        y="29"
        fontFamily="'DM Serif Display', serif"
        fontSize="11"
        fill="#C8860E"
        textAnchor="middle"
        letterSpacing="2"
      >
        UV
      </text>
    </svg>
  );
}
