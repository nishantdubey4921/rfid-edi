import { useState } from 'react';
import { Landmark } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle = 'Heritage site visual',
  fallbackSubtitle = 'Sample reference placeholder',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#ddddd6] dark:bg-[#22262a] text-[#2b2f33] dark:text-[#e9e9e4] rule-all"
      >
        <Landmark className="w-7 h-7 mb-3 text-[#0f5c5a] dark:text-[#e9e9e4]" aria-hidden="true" />
        <p className="font-display text-base">{fallbackTitle}</p>
        <p className="text-xs text-[#4b5258] dark:text-[#c2c5bf] mt-1">{fallbackSubtitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
