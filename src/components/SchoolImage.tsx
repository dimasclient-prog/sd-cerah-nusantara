import { useState, useEffect } from 'react';
import { GraduationCap } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SchoolImageProps {
  src?: string | null;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SchoolImage({ src, alt, className, fallbackTitle }: SchoolImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (!src || hasError) {
    return (
      <div
        className={cn(
          'flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-blue-50 text-slate-500 p-6 text-center',
          className
        )}
      >
        <GraduationCap className="w-8 h-8 text-primary/60 mb-2" />
        <span className="text-xs font-medium text-slate-600 line-clamp-2">
          {fallbackTitle || alt}
        </span>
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
