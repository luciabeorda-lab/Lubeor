import { ArrowRight } from 'lucide-react';
import type { LinkItem } from '../types/site';

interface LinkButtonProps {
  item: LinkItem;
  index: number;
  onPendingClick: (item: LinkItem) => void;
  onInternalNavigate?: (view: NonNullable<LinkItem['internalView']>) => void;
}

export function LinkButton({
  item,
  index,
  onPendingClick,
  onInternalNavigate,
}: LinkButtonProps) {
  const delayClass =
    index === 0 ? 'lubeor-delay-1' : index === 1 ? 'lubeor-delay-2' : 'lubeor-delay-3';

  const baseClasses = [
    'group lubeor-reveal lubeor-card-transition',
    delayClass,
    'flex w-full items-center justify-between gap-4 rounded-[26px]',
    'px-6 py-4 sm:px-7 sm:py-[18px] min-h-[78px]',
    'border border-lubeor-forest/24 bg-lubeor-cream-light/85',
    'shadow-[0_8px_20px_-18px_rgba(36,53,39,0.22)]',
    'text-left cursor-pointer',
    'hover:-translate-y-0.5 hover:border-lubeor-terracotta hover:bg-lubeor-terracotta',
    'hover:shadow-[0_12px_26px_-14px_rgba(172,94,63,0.45)]',
    'active:translate-y-0 active:scale-[0.992] active:border-lubeor-terracotta-hover active:bg-lubeor-terracotta-hover',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lubeor-terracotta',
  ].join(' ');

  const content = (
    <>
      <span className="min-w-0 flex-1">
        <span className="block font-sans text-[0.98rem] sm:text-[1.03rem] font-medium leading-[1.35] text-lubeor-forest transition-colors duration-200 group-hover:text-white group-active:text-white">
          {item.title}
        </span>
        {item.description ? (
          <span className="mt-1 block font-sans text-[0.86rem] sm:text-[0.89rem] leading-[1.45] text-lubeor-forest-muted transition-colors duration-200 group-hover:text-white/95 group-active:text-white/95">
            {item.description}
          </span>
        ) : null}
      </span>

      <span
        aria-hidden="true"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-lubeor-forest/20 bg-lubeor-forest/[0.04] text-lubeor-forest transition-all duration-200 group-hover:border-lubeor-cream group-hover:bg-lubeor-cream group-hover:text-lubeor-terracotta group-active:border-lubeor-cream group-active:bg-lubeor-cream group-active:text-lubeor-terracotta"
      >
        <ArrowRight
          className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-[2px]"
          strokeWidth={1.85}
        />
      </span>
    </>
  );

  const hasValidUrl = Boolean(item.url && item.url.trim().length > 0);

  if (hasValidUrl && item.url) {
    return (
      <a
        href={item.url}
        target={item.openInNewTab ? '_blank' : undefined}
        rel={item.openInNewTab ? 'noopener noreferrer' : undefined}
        className={baseClasses}
      >
        {content}
      </a>
    );
  }

  const handleClick = () => {
    if (item.internalView && onInternalNavigate) {
      onInternalNavigate(item.internalView);
      return;
    }
    onPendingClick(item);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={baseClasses}
      aria-label={`${item.title}${item.description ? `. ${item.description}` : ''}`}
    >
      {content}
    </button>
  );
}
