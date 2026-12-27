import { useEffect, useState } from 'react';
import { BrandHeader } from './components/BrandHeader';
import { EditorialImage } from './components/EditorialImage';
import { Footer } from './components/Footer';
import { LinkButton } from './components/LinkButton';
import { NoticeToast } from './components/NoticeToast';
import { TravelEssentialsPage } from './components/TravelEssentialsPage';
import { siteConfig } from './config/siteConfig';
import type { LinkItem, SocialLink } from './types/site';

type ActiveView = 'home' | 'travel-essentials';

function getViewFromHash(): ActiveView {
  return window.location.hash === '#travel-essentials'
    ? 'travel-essentials'
    : 'home';
}

export default function App() {
  const [notice, setNotice] = useState<string | null>(null);
  const [activeView, setActiveView] = useState<ActiveView>(() =>
    getViewFromHash()
  );

  const activeLinks = siteConfig.links.filter((item) => item.enabled);
  const showImage = siteConfig.brand.hero.showImage;

  useEffect(() => {
    const syncViewFromUrl = () => {
      setActiveView(getViewFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', syncViewFromUrl);
    window.addEventListener('popstate', syncViewFromUrl);
    return () => {
      window.removeEventListener('hashchange', syncViewFromUrl);
      window.removeEventListener('popstate', syncViewFromUrl);
    };
  }, []);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 3600);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const navigateTo = (view: ActiveView) => {
    const targetHash = view === 'travel-essentials' ? '#travel-essentials' : '';
    if (view === 'home' && window.location.hash) {
      window.history.pushState(
        null,
        '',
        window.location.pathname + window.location.search
      );
    } else if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handlePendingLink = (item: LinkItem) => {
    setNotice(
      item.pendingMessage ?? 'Este enlace estará disponible próximamente.'
    );
  };

  const handlePendingSocial = (social: SocialLink) => {
    setNotice(
      `El perfil de ${social.label} de ${siteConfig.brand.name} se vinculará próximamente.`
    );
  };

  if (activeView === 'travel-essentials') {
    return (
      <>
        <TravelEssentialsPage
          brandName={siteConfig.brand.name}
          socials={siteConfig.socials}
          onBack={() => navigateTo('home')}
          onPendingSocial={handlePendingSocial}
        />
        <NoticeToast message={notice} onClose={() => setNotice(null)} />
      </>
    );
  }

  return (
    <div className="lubeor-canvas flex min-h-svh flex-col justify-center">
      <main
        className={`mx-auto w-full px-5 py-9 sm:px-8 sm:py-12 lg:px-12 lg:py-16 ${
          showImage ? 'max-w-[980px]' : 'max-w-[540px]'
        }`}
      >
        <div
          className={
            showImage
              ? 'grid grid-cols-1 items-center gap-7 sm:gap-9 lg:grid-cols-12 lg:gap-14'
              : 'flex flex-col items-stretch'
          }
        >
          {showImage ? (
            <div className="mx-auto w-full lg:col-span-5">
              <EditorialImage
                hero={siteConfig.brand.hero}
                brandName={siteConfig.brand.name}
              />
            </div>
          ) : null}

          <div
            className={
              showImage
                ? 'mx-auto w-full max-w-[460px] lg:col-span-7 lg:mx-0 lg:max-w-[490px]'
                : 'w-full'
            }
          >
            <BrandHeader brand={siteConfig.brand} centered={!showImage} />

            {activeLinks.length > 0 ? (
              <section
                aria-label="Enlaces principales"
                className="mt-8 flex flex-col gap-3.5 sm:mt-9 sm:gap-4"
              >
                {activeLinks.map((item, index) => (
                  <LinkButton
                    key={item.id}
                    item={item}
                    index={index}
                    onPendingClick={handlePendingLink}
                    onInternalNavigate={(view) => navigateTo(view)}
                  />
                ))}
              </section>
            ) : null}

            <Footer
              socials={siteConfig.socials}
              centered={!showImage}
              onPendingSocial={handlePendingSocial}
            />
          </div>
        </div>
      </main>

      <NoticeToast message={notice} onClose={() => setNotice(null)} />
    </div>
  );
}
