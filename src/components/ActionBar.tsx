import { MessageCircle, Phone } from 'lucide-react';
import { SITE } from '@/data/content';

export function ActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex h-[var(--bar-h)] items-stretch border-t border-cocoa/10 bg-milk/95 backdrop-blur-sm md:hidden">
      <a
        href={SITE.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-1 items-center justify-center gap-2 font-semibold text-[#0b3d1e]"
      >
        <MessageCircle className="size-5 text-[#25d366]" aria-hidden /> WhatsApp us
      </a>
      <a
        href={SITE.phoneHref}
        className="flex flex-1 items-center justify-center gap-2 border-l border-cocoa/10 font-semibold text-cocoa"
      >
        <Phone className="size-5 text-toffee" aria-hidden /> Call
      </a>
    </div>
  );
}
