import { useEffect, useState } from 'react';
import { GraduationCap } from 'lucide-react';
import { cn } from '@/lib/utils';

type LogoSize = 'xs' | 'sm' | 'md' | 'lg';

interface SchoolLogoProps {
  src?: string | null;
  alt: string;
  size?: LogoSize;
  darkSurface?: boolean;
  className?: string;
}

const SIZE_CLASSES: Record<LogoSize, string> = {
  xs: 'w-8 h-8 rounded-lg',
  sm: 'w-9 h-9 rounded-lg',
  md: 'w-11 h-11 rounded-xl',
  lg: 'w-14 h-14 rounded-xl',
};

const ICON_CLASSES: Record<LogoSize, string> = {
  xs: 'w-4 h-4',
  sm: 'w-5 h-5',
  md: 'w-6 h-6',
  lg: 'w-7 h-7',
};

function isSafeLogoUrl(url?: string | null): url is string {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  return (
    trimmed.startsWith('data:image/') ||
    trimmed.startsWith('/') ||
    /^https?:\/\//i.test(trimmed)
  );
}

export function SchoolLogo({
  src,
  alt,
  size = 'sm',
  darkSurface = false,
  className,
}: SchoolLogoProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  const validSrc = isSafeLogoUrl(src) && !hasError;

  if (!validSrc) {
    return (
      <div
        className={cn(
          'bg-gradient-hero flex items-center justify-center shrink-0',
          SIZE_CLASSES[size],
          className
        )}
      >
        <GraduationCap className={cn('text-primary-foreground', ICON_CLASSES[size])} />
      </div>
    );
  }

  return (
    <div
      className={cn(
        'flex items-center justify-center shrink-0 overflow-hidden',
        darkSurface ? 'bg-white/95 p-1 shadow-sm' : 'bg-card border border-border/60 p-0.5',
        SIZE_CLASSES[size],
        className
      )}
    >
      <img
        src={src.trim()}
        alt={`Logo ${alt}`}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="w-full h-full object-contain"
      />
    </div>
  );
}
