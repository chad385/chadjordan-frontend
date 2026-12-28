import type { ProjectImage } from '@/lib/work';

export default function NativeStill({
  src,
  alt,
  caption,
  width,
  height,
  className = '',
  onDark = false,
}: ProjectImage & {
  className?: string;
  onDark?: boolean;
}) {
  return (
    <figure className={`min-w-0 ${className}`}>
      <div className={`overflow-hidden ${onDark ? 'bg-[color:var(--charcoal)]' : 'bg-[color:var(--ink)]'}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          className="block h-auto w-full"
        />
      </div>
      {caption ? (
        <figcaption className={`label mt-2 ${onDark ? 'text-[color:rgba(244,243,238,0.7)]' : ''}`}>
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
