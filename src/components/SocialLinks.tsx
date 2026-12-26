import type { SocialLink } from '../types/site';

interface SocialLinksProps {
  socials: SocialLink[];
  centered?: boolean;
  onPendingSocial: (social: SocialLink) => void;
}

function InstagramGlyph() {
  return (
    <svg
      aria-hidden="true"
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function TikTokGlyph() {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

export function SocialLinks({
  socials,
  centered = false,
  onPendingSocial,
}: SocialLinksProps) {
  const activeSocials = socials.filter((social) => social.enabled);
  if (activeSocials.length === 0) return null;

  return (
    <nav
      aria-label="Redes sociales"
      className={`flex items-center gap-2 ${
        centered ? 'justify-center' : 'justify-center lg:justify-start'
      }`}
    >
      {activeSocials.map((social) => {
        const icon =
          social.id === 'instagram' ? <InstagramGlyph /> : <TikTokGlyph />;
        const classes =
          'inline-flex min-h-[44px] items-center gap-2 rounded-full px-3.5 text-[0.84rem] font-medium text-lubeor-forest-soft transition-colors duration-200 hover:bg-lubeor-forest/[0.06] hover:text-lubeor-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lubeor-forest cursor-pointer whitespace-nowrap shrink-0';

        if (social.url && social.url.trim().length > 0) {
          return (
            <a
              key={social.id}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className={classes}
              aria-label={`Visitar ${social.label} de Lucia A. Beorda`}
            >
              {icon}
              <span>{social.label}</span>
            </a>
          );
        }

        return (
          <button
            key={social.id}
            type="button"
            onClick={() => onPendingSocial(social)}
            className={classes}
            aria-label={`${social.label} de Lucia A. Beorda`}
          >
            {icon}
            <span>{social.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
