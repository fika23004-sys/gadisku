import React, { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  zoomHint?: 'normal' | 'back' | 'detail';
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  zoomHint = 'normal',
}) => {
  const [hasError, setHasError] = useState(false);

  const transformClass =
    zoomHint === 'detail'
      ? 'scale-125 object-center'
      : zoomHint === 'back'
      ? 'scale-105 object-right'
      : 'object-center';

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 via-slate-100 to-blue-100 text-slate-600 p-4 text-center ${className}`}
      >
        <ImageOff className="w-7 h-7 text-blue-700 mb-2 shrink-0" aria-hidden="true" />
        <span className="text-xs font-medium text-slate-700 line-clamp-2 max-w-[22ch]">{alt}</span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-slate-100 ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover transition-transform duration-200 ${transformClass} ${imgClassName}`}
      />
    </div>
  );
};
