import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowUp } from 'lucide-react';
import { TRAVEL_ESSENTIALS_CATEGORIES } from '../data/travelApps';
import { AppCard } from './AppCard';
import { Footer } from './Footer';
import type { SocialLink } from '../types/site';

interface TravelEssentialsPageProps {
  brandName: string;
  socials: SocialLink[];
  onBack: () => void;
  onPendingSocial: (social: SocialLink) => void;
}

function TravelCompassMark() {
  return (
    <svg
      aria-hidden="true"
      width="44"
      height="44"
      viewBox="0 0 48 48"
      fill="none"
      className="text-lubeor-forest"
    >
      <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="1" strokeOpacity="0.28" />
      <path
        d="M9 28.5C15.5 23 22 25.5 29.5 18.5C32.5 15.8 35.5 14 38 13"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeDasharray="2.5 3.5"
        strokeOpacity="0.55"
      />
      <circle cx="11" cy="27.2" r="2" fill="currentColor" fillOpacity="0.55" />
      <path
        d="M34.5 11.2L39.6 11.8L37.4 16.5L36.2 13.7L34.5 11.2Z"
        fill="#AC5E3F"
      />
      <path
        d="M24 3v4M24 41v4M3 24h4M41 24h4"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeOpacity="0.28"
      />
    </svg>
  );
}

export function TravelEssentialsPage({
  brandName,
  socials,
  onBack,
  onPendingSocial,
}: TravelEssentialsPageProps) {
  const [activeCategory, setActiveCategory] = useState<string>(
    TRAVEL_ESSENTIALS_CATEGORIES[0].id
  );
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveCategory(visible[0].target.id);
        }
      },
      {
        rootMargin: '-120px 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    TRAVEL_ESSENTIALS_CATEGORIES.forEach((cat) => {
      const el = sectionRefs.current[cat.id];
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleJumpToCategory = (categoryId: string) => {
    setActiveCategory(categoryId);
    const el = sectionRefs.current[categoryId];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="lubeor-canvas min-h-svh">
      {/* Barra superior compacta y editorial */}
      <header className="sticky top-0 z-30 border-b border-lubeor-forest/12 bg-lubeor-cream/88 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[1040px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap font-sans text-[0.86rem] font-medium text-lubeor-forest transition-colors hover:text-lubeor-terracotta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lubeor-forest"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            <span>Volver</span>
          </button>

          <button
            type="button"
            onClick={onBack}
            className="cursor-pointer whitespace-nowrap shrink-0 font-serif text-[1.05rem] font-semibold tracking-[0.01em] text-lubeor-forest transition-colors hover:text-lubeor-terracotta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lubeor-forest"
          >
            {brandName}
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-[1040px] px-5 pb-16 pt-10 sm:px-8 sm:pt-14 lg:px-10">
        {/* Encabezado editorial */}
        <section className="lubeor-reveal flex flex-col items-center text-center">
          <TravelCompassMark />

          <h1 className="mt-5 font-serif text-[clamp(2.25rem,5.2vw,3.6rem)] font-bold leading-[1.05] tracking-[0.04em] text-lubeor-forest [text-wrap:balance]">
            MY TRAVEL <span className="font-normal italic tracking-[0.01em] text-lubeor-forest-soft">ESSENTIALS</span>
          </h1>

          <p className="mt-4 max-w-[54ch] font-sans text-[0.98rem] leading-[1.65] text-lubeor-forest-muted sm:text-[1.03rem] [text-wrap:balance]">
            Mis aplicaciones favoritas para organizar viajes, descubrir nuevos lugares y aprovechar cada experiencia al máximo.
          </p>
        </section>

        {/* Navegación horizontal por categorías */}
        <nav
          aria-label="Categorías de aplicaciones"
          className="mt-10 border-y border-lubeor-forest/12 py-3.5 sm:mt-12"
        >
          <div className="flex items-center gap-2 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {TRAVEL_ESSENTIALS_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => handleJumpToCategory(category.id)}
                  className={`inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 font-sans text-[0.8rem] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lubeor-terracotta ${
                    isActive
                      ? 'bg-lubeor-forest text-lubeor-cream'
                      : 'border border-lubeor-forest/18 bg-lubeor-cream-light/70 text-lubeor-forest-soft hover:border-lubeor-terracotta hover:text-lubeor-terracotta'
                  }`}
                >
                  <span className="tabular-nums opacity-75">{category.number}.</span>
                  <span>{category.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* Listado de categorías y aplicaciones */}
        <div className="mt-10 flex flex-col gap-12 sm:mt-14 sm:gap-16">
          {TRAVEL_ESSENTIALS_CATEGORIES.map((category) => (
            <section
              key={category.id}
              id={category.id}
              ref={(el) => {
                sectionRefs.current[category.id] = el;
              }}
              aria-labelledby={`heading-${category.id}`}
              className="scroll-mt-24"
            >
              <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2 border-b border-lubeor-forest/14 pb-3 sm:mb-6">
                <h2
                  id={`heading-${category.id}`}
                  className="font-serif text-[1.4rem] font-semibold leading-tight tracking-[0.03em] text-lubeor-forest sm:text-[1.65rem]"
                >
                  <span className="mr-2 font-sans text-[0.84rem] font-medium tabular-nums tracking-[0.14em] text-lubeor-terracotta">
                    {category.number}.
                  </span>
                  {category.title}
                </h2>
                <span className="font-sans text-[0.78rem] tabular-nums tracking-[0.08em] text-lubeor-forest-muted">
                  {category.apps.length} {category.apps.length === 1 ? 'app' : 'apps'}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
                {category.apps.map((app) => (
                  <AppCard key={app.id} app={app} />
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Acciones de cierre y redes */}
        <div className="mt-14 flex flex-col items-center gap-4 border-t border-lubeor-forest/14 pt-8 sm:mt-16 sm:flex-row sm:justify-between">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-lubeor-forest/24 bg-lubeor-cream-light/85 px-5 py-2 font-sans text-[0.86rem] font-medium text-lubeor-forest transition-colors duration-200 hover:border-lubeor-terracotta hover:bg-lubeor-terracotta hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lubeor-terracotta"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            <span>Volver al inicio</span>
          </button>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 whitespace-nowrap px-3 font-sans text-[0.84rem] font-medium text-lubeor-forest-soft transition-colors hover:text-lubeor-terracotta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lubeor-forest"
          >
            <span>Subir</span>
            <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.85} aria-hidden="true" />
          </button>
        </div>

        <Footer
          socials={socials}
          centered
          onPendingSocial={onPendingSocial}
        />
      </main>
    </div>
  );
}
