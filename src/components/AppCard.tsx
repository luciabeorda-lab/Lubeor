import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { TravelApp } from '../data/travelApps';

interface AppCardProps {
  app: TravelApp;
}

export function AppCard({ app }: AppCardProps) {
  const [iconError, setIconError] = useState(false);

  return (
    <article className="group lubeor-card-transition flex h-full flex-col justify-between gap-4 rounded-2xl border border-lubeor-forest/16 bg-lubeor-cream-light/90 p-5 shadow-[0_8px_24px_-20px_rgba(36,53,39,0.22)] hover:-translate-y-0.5 hover:border-lubeor-forest/35 hover:shadow-[0_14px_30px_-20px_rgba(36,53,39,0.28)] sm:p-6">
      <div className="flex items-start gap-4">
        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-[13px] bg-lubeor-sand/40 ring-1 ring-lubeor-forest/10 sm:h-[60px] sm:w-[60px]">
          {!iconError ? (
            <img
              src={app.iconSrc}
              alt={`Icono oficial de ${app.name}`}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setIconError(true)}
              className="block h-full w-full object-cover"
            />
          ) : (
            <div
              aria-hidden="true"
              className="flex h-full w-full items-center justify-center bg-lubeor-sand/60 font-serif text-lg font-semibold text-lubeor-forest"
            >
              {app.name.slice(0, 1)}
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="font-sans text-[1.02rem] font-semibold leading-snug text-lubeor-forest sm:text-[1.06rem]">
              {app.name}
            </h3>
            <span className="shrink-0 font-sans text-[0.72rem] tabular-nums tracking-[0.06em] text-lubeor-forest-muted/75">
              {String(app.order).padStart(2, '0')}
            </span>
          </div>
          <p className="mt-1.5 font-sans text-[0.87rem] leading-[1.54] text-lubeor-forest-muted sm:text-[0.89rem]">
            {app.description}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-end border-t border-lubeor-forest/10 pt-3.5">
        <a
          href={app.appStoreUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Download ${app.name} for iOS in Apple App Store`}
          className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-full border border-lubeor-forest/24 bg-transparent px-4 py-2 font-sans text-[0.82rem] font-medium text-lubeor-forest transition-all duration-200 hover:border-lubeor-terracotta hover:bg-lubeor-terracotta hover:text-white active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lubeor-terracotta"
        >
          <span>Download for iOS</span>
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" strokeWidth={1.85} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
