import type { BrandConfig } from '../types/site';

interface BrandHeaderProps {
  brand: BrandConfig;
  centered?: boolean;
}

export function BrandHeader({ brand, centered = false }: BrandHeaderProps) {
  return (
    <header
      className={`lubeor-reveal ${
        centered
          ? 'items-center text-center'
          : 'items-center text-center lg:items-start lg:text-left'
      } flex flex-col`}
    >
      <h1 className="font-serif text-[clamp(2.35rem,4.6vw,3.45rem)] font-bold leading-[1.08] tracking-[0.01em] text-lubeor-forest [text-wrap:balance]">
        {brand.name}
      </h1>

      <p className="mt-2 font-serif text-[1.45rem] sm:text-[1.7rem] font-normal italic leading-[1.2] text-lubeor-forest-soft">
        {brand.tagline}
      </p>

      <p className="mt-4 max-w-[40ch] font-sans text-[0.95rem] sm:text-[1rem] leading-[1.62] text-lubeor-forest-muted [text-wrap:balance]">
        {brand.description}
      </p>
    </header>
  );
}
