import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
  monogram?: string;
  className?: string;
  tone?: 'light' | 'dark';
}

export function ResilientImage({
  src,
  alt,
  fallbackTitle,
  fallbackSubtitle,
  monogram,
  className = 'w-full h-full object-cover',
  tone = 'light',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    const isDark = tone === 'dark';
    return (
      <div
        role="img"
        aria-label={alt}
        className={`w-full h-full flex flex-col items-center justify-center p-6 text-center select-none ${
          isDark
            ? 'bg-gradient-to-br from-[#152B39] via-[#102430] to-[#0E1F2A] text-[#F1F5F4]'
            : 'bg-gradient-to-br from-[#EFF2F0] via-[#E6ECE8] to-[#DCE4DF] text-[#11222C]'
        }`}
      >
        <div
          className={`w-12 h-12 mb-3 flex items-center justify-center border ${
            isDark
              ? 'border-white/20 text-[#D4B875]'
              : 'border-[#165B43]/25 text-[#165B43]'
          }`}
        >
          {monogram ? (
            <span className="font-mono text-xs font-semibold tracking-wider">
              {monogram}
            </span>
          ) : (
            <BookOpen className="w-5 h-5" strokeWidth={1.6} />
          )}
        </div>
        <p className="font-display font-semibold text-sm leading-snug max-w-[16rem]">
          {fallbackTitle}
        </p>
        {fallbackSubtitle && (
          <p
            className={`mt-1 text-xs leading-snug ${
              isDark ? 'text-white/65' : 'text-[#61727D]'
            }`}
          >
            {fallbackSubtitle}
          </p>
        )}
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
      loading="lazy"
    />
  );
}
