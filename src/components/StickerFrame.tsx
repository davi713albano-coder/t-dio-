import type { CSSProperties } from 'react';

interface StickerFrameProps {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** Tilt between -4 and 4 degrees */
  angle: number;
  onDark?: boolean;
  priority?: boolean;
  className?: string;
}

export function StickerFrame({
  src,
  width,
  height,
  alt,
  angle,
  onDark = false,
  priority = false,
  className = '',
}: StickerFrameProps) {
  const style = {
    '--sticker-angle': `${angle}deg`,
  } as CSSProperties;

  return (
    <img
      src={src}
      width={width}
      height={height}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      style={style}
      className={`sticker-loose ${onDark ? 'sticker-loose-on-dark' : ''} block h-auto aspect-square object-contain max-w-full select-none ${className}`}
    />
  );
}
