import React from 'react';
import { siteConfig } from '../../data/siteConfig';
import { buildWhatsAppLink } from '../../utils/formatters';
import { MessageCircle } from 'lucide-react';

export const WhatsAppButton: React.FC = () => {
  const waUrl = buildWhatsAppLink(
    siteConfig.whatsapp.number,
    siteConfig.whatsapp.defaultMessage
  );

  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 group flex items-center gap-3 p-3.5 sm:px-5 sm:py-3.5 rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-2xl shadow-emerald-950/80 hover:shadow-emerald-600/40 hover:scale-105 active:scale-95 transition-all duration-300 border border-emerald-400/30 select-none"
      aria-label="Chat with Concierge on WhatsApp"
    >
      <div className="relative">
        <MessageCircle className="w-6 h-6 fill-white/20" />
        <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-300 animate-ping" />
        <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400" />
      </div>
      <span className="hidden sm:inline-block font-sans text-sm font-semibold tracking-wide">
        Chat with Us
      </span>
    </a>
  );
};
