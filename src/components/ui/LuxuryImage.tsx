import React, { useState } from 'react';

interface LuxuryImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  fallbackLabel?: string;
  fallbackColor?: string;
  aspectClass?: string;
}

export default function LuxuryImage({
  src,
  alt,
  fallbackLabel = 'ANUPOONAM SAREES',
  fallbackColor = '#991B24',
  aspectClass = '',
  className = '',
  loading = 'lazy',
  ...rest
}: LuxuryImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  if (errored || !src) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden ${aspectClass} ${className}`}
        style={{
          background: `linear-gradient(145deg, ${fallbackColor} 0%, #64151E 55%, #292421 100%)`,
        }}
        role="img"
        aria-label={alt}
      >
        <svg
          className="absolute inset-0 w-full h-full opacity-15"
          viewBox="0 0 120 120"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <pattern id="luxury-fallback" width="30" height="30" patternUnits="userSpaceOnUse">
              <polygon points="15,3 27,15 15,27 3,15" fill="none" stroke="#C5A15A" strokeWidth="0.7" />
              <circle cx="15" cy="15" r="1.5" fill="#C5A15A" />
            </pattern>
          </defs>
          <rect width="120" height="120" fill="url(#luxury-fallback)" />
        </svg>
        <div className="relative z-10 px-4 text-center">
          <span className="block w-8 h-px bg-antique-gold mx-auto mb-2" />
          <span className="font-heading text-xs sm:text-sm tracking-[0.22em] uppercase text-warm-ivory/90">
            {fallbackLabel}
          </span>
          <span className="block w-8 h-px bg-antique-gold mx-auto mt-2" />
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-soft-cream ${aspectClass}`}>
      {!loaded && <div className="absolute inset-0 skeleton" aria-hidden="true" />}
      <img
        src={src}
        alt={alt}
        loading={loading}
        onLoad={() => setLoaded(true)}
        onError={() => setErrored(true)}
        className={`${className} transition-opacity duration-500 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
        {...rest}
      />
    </div>
  );
}
