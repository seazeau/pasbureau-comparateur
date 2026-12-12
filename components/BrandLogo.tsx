interface BrandLogoProps {
  size?: 'sm' | 'md';
}

export function BrandLogo({ size = 'md' }: BrandLogoProps) {
  const dim = size === 'md' ? 'h-8 w-8' : 'h-7 w-7';
  const textSize = size === 'md' ? 'text-base' : 'text-sm';

  return (
    <span className="inline-flex items-center gap-2.5 text-zinc-950">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 64 64"
        className={`${dim} shrink-0`}
        aria-hidden="true"
      >
        <rect width="64" height="64" rx="16" fill="#09090b" />
        <rect x="10" y="44" width="44" height="7" rx="3.5" fill="#10b981" />
        <text
          x="32"
          y="35"
          textAnchor="middle"
          fontFamily="system-ui, -apple-system, BlinkMacSystemFont, sans-serif"
          fontWeight="800"
          fontSize="25"
          letterSpacing="-1.5"
          fill="#ffffff"
        >
          QT
        </text>
      </svg>
      <span className={`${textSize} font-bold tracking-tight`}>
        Quel<span className="text-emerald-700">Tapis</span>
      </span>
    </span>
  );
}
