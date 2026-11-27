import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, getGeneralInquiryMessage } from '../config/whatsapp';

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl(getGeneralInquiryMessage())}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar a Alba por WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-sm font-bold text-white shadow-xl ring-4 ring-white/80 transition-all hover:scale-105 hover:bg-[#1FB857] focus:outline-none"
    >
      <MessageCircle className="h-5 w-5 fill-current" />
      <span className="hidden sm:inline">Escribir a Alba</span>
    </a>
  );
}
