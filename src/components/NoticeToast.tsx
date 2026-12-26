import { X } from 'lucide-react';

interface NoticeToastProps {
  message: string | null;
  onClose: () => void;
}

export function NoticeToast({ message, onClose }: NoticeToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 left-1/2 z-50 w-[calc(100%-2.5rem)] max-w-md -translate-x-1/2"
    >
      <div className="flex items-center justify-between gap-3 rounded-2xl border border-lubeor-forest/20 bg-lubeor-forest px-4 py-3 text-[0.87rem] leading-snug text-lubeor-cream shadow-[0_18px_36px_-14px_rgba(36,53,39,0.38)]">
        <span>{message}</span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar aviso"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-lubeor-cream/80 transition-colors hover:bg-lubeor-cream/15 hover:text-lubeor-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lubeor-sand cursor-pointer"
        >
          <X className="h-3.5 w-3.5" strokeWidth={1.8} />
        </button>
      </div>
    </div>
  );
}
