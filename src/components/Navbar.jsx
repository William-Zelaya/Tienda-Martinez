import React, { useState } from 'react';
import { Menu, MessageCircle, QrCode, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { buildWhatsAppUrl, getGeneralInquiryMessage } from '../config/whatsapp';

const NAV_LINKS = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#catalogo', label: 'Catálogo' },
  { href: '#personalizados', label: 'Pedidos personalizados' },
  { href: '#galeria', label: 'Galería' },
  { href: '#sobre-elizabeth', label: 'Sobre Elizabeth' },
];

export function Navbar({ onOpenQr }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E8DDD0]/80 bg-[#FAF6F0]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#inicio" className="focus:outline-none">
          <BrandLogo />
        </a>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Navegación principal">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#5A4447] transition-colors hover:text-[#9B5C65]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenQr}
            title="Código QR de la tienda"
            aria-label="Abrir código QR de la tienda"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E8DDD0] bg-white text-[#5A4447] shadow-2xs transition-colors hover:border-[#B97A82] hover:bg-[#FCECEF] hover:text-[#9B5C65]"
          >
            <QrCode className="h-4 w-4" />
          </button>

          <a
            href={buildWhatsAppUrl(getGeneralInquiryMessage())}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#B97A82] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#9B5C65] hover:shadow"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E8DDD0] bg-white text-[#3B2B2D] lg:hidden"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#E8DDD0] bg-[#FAF6F0] px-4 pb-5 pt-3 lg:hidden">
          <nav className="flex flex-col gap-2" aria-label="Menú móvil">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#3B2B2D] transition-colors hover:bg-[#FCECEF] hover:text-[#9B5C65]"
              >
                {item.label}
              </a>
            ))}
            <a
              href={buildWhatsAppUrl(getGeneralInquiryMessage())}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleLinkClick}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#B97A82] px-4 py-2.5 text-sm font-semibold text-white shadow-sm"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Escribir a Alba por WhatsApp</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
