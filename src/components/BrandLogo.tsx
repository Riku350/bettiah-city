export function BrandMark({ className = 'h-12 w-auto' }: { className?: string }) {
  return (
    <picture className="inline-flex shrink-0 items-center">
      <source srcSet="/images/brand/bettiah-city-logo.webp" type="image/webp" />
      <img
        src="/images/brand/bettiah-city-logo.png"
        alt="BETTIAH CITY – Your District, Our Pride"
        className={`${className} object-contain`}
        decoding="async"
      />
    </picture>
  );
}
