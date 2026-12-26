import { useState } from 'react';
import type { HeroMediaConfig } from '../types/site';

interface EditorialImageProps {
  hero: HeroMediaConfig;
  brandName: string;
}

export function EditorialImage({ hero, brandName }: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="lubeor-reveal flex justify-center">
      <div className="rounded-full border border-lubeor-forest/22 p-2 sm:p-2.5 shadow-[0_22px_48px_-26px_rgba(36,53,39,0.28)]">
        <div className="relative h-36 w-36 overflow-hidden rounded-full bg-lubeor-sand/50 sm:h-44 sm:w-44 lg:h-[300px] lg:w-[300px] xl:h-[330px] xl:w-[330px]">
          {!hasError ? (
            <img
              src={hero.imageSrc}
              alt={hero.imageAlt}
              loading="eager"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setHasError(true)}
              className="block h-full w-full rounded-full object-cover object-[50%_18%]"
            />
          ) : (
            <div
              role="img"
              aria-label={hero.imageAlt}
              className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-lubeor-cream-light via-lubeor-cream to-lubeor-sand/70 px-6 text-center"
            >
              <span className="font-serif text-xl italic tracking-[0.12em] text-lubeor-forest">
                {brandName}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
