export default function UiFrame({
  src,
  alt,
  caption,
  crop = 'full',
}: {
  src: string;
  alt: string;
  caption?: string;
  crop?: 'full' | 'controls' | 'howto';
}) {
  const cropped = crop !== 'full';

  return (
    <figure className="min-w-0 max-w-full">
      <div
        className={`max-w-full overflow-x-auto border border-[color:var(--hairline-dark)] bg-[color:var(--ink)] ${
          cropped ? 'aspect-[16/11] overflow-hidden' : ''
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          className={
            cropped
              ? `h-full w-full object-cover ${crop === 'controls' ? 'object-bottom' : 'object-[center_52%]'}`
              : 'block h-auto w-[720px] max-w-none md:w-full md:max-w-full'
          }
        />
      </div>
      {caption ? <figcaption className="label mt-3">{caption}</figcaption> : null}
    </figure>
  );
}
