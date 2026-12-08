import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`resilient-fallback ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          viewBox="0 0 48 48"
          width="36"
          height="36"
          fill="none"
          stroke="#C89B5E"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <path d="M9 43V22C9 15 14 12 18 9C21 7 22.5 5.5 24 4C25.5 5.5 27 7 30 9C34 12 39 15 39 22V43H9Z" />
          <circle cx="24" cy="26" r="2.2" fill="#C89B5E" />
        </svg>
        <span>{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
    />
  );
}
