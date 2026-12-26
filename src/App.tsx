import { useEffect, useState } from 'react';
import { BrandHeader } from './components/BrandHeader';
import { EditorialImage } from './components/EditorialImage';
import { Footer } from './components/Footer';
import { LinkButton } from './components/LinkButton';
import { NoticeToast } from './components/NoticeToast';
import { siteConfig } from './config/siteConfig';
import type { LinkItem, SocialLink } from './types/site';

export default function App() {
  const [notice, setNotice] = useState<string | null>(null);

  const activeLinks = siteConfig.links.filter((item) => item.enabled);
  const showImage = siteConfig.brand.hero.showImage;

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 3600);
    return () => window.clearTimeout(timer);
  }, [notice]);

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
