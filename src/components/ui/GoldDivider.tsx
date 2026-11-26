interface GoldDividerProps {
  className?: string;
  width?: string;
}

export default function GoldDivider({ className = '', width = 'w-24' }: GoldDividerProps) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className={`h-px ${width} bg-gradient-to-r from-transparent via-antique-gold to-antique-gold`} />
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
        <polygon points="8,1 15,8 8,15 1,8" stroke="#C5A15A" strokeWidth="1" fill="none" />
        <circle cx="8" cy="8" r="2" fill="#C5A15A" />
      </svg>
      <span className={`h-px ${width} bg-gradient-to-l from-transparent via-antique-gold to-antique-gold`} />
    </div>
  );
}
