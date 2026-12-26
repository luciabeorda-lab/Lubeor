import type { SocialLink } from '../types/site';
import { SocialLinks } from './SocialLinks';

interface FooterProps {
  socials: SocialLink[];
  centered?: boolean;
  onPendingSocial: (social: SocialLink) => void;
}

export function Footer({
  socials,
  centered = false,
  onPendingSocial,
}: FooterProps) {
  return (
    <footer
      className={`mt-9 border-t border-lubeor-forest/15 pt-6 ${
        centered ? 'text-center' : 'text-center lg:text-left'
      }`}
    >
      <SocialLinks
        socials={socials}
        centered={centered}
        onPendingSocial={onPendingSocial}
      />
    </footer>
  );
}
