import React from 'react';
import { Globe, Heart, MapPin, MessageCircle, QrCode } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { STORE_CONFIG } from '../config/store';
import {
  buildWhatsAppUrl,
  formatDisplayPhone,
  getGeneralInquiryMessage,
  getQuoteInquiryMessage,
} from '../config/whatsapp';

export function Footer({ onOpenQr }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E8DDD0] bg-[#FAF6F0] pb-20 pt-14 sm:pb-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <BrandLogo />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#705A5D]">
              “{STORE_CONFIG.heroQuote}”
            </p>
            <p className="mt-3 text-xs font-medium text-[#9B5C65]">
              Emprendimiento artesanal de {STORE_CONFIG.ownerName}
            </p>
            <div className="mt-3 space-y-1.5 text-xs text-[#5A4447]">
              <p className="inline-flex items-center gap-1.5 font-semibold text-[#3B2B2D]">
                <MapPin className="h-3.5 w-3.5 text-[#B97A82]" />
                <span>{STORE_CONFIG.location}</span>
              </p>
              <p className="flex items-center gap-1.5">
                <Globe className="h-3.5 w-3.5 shrink-0 text-[#C5A059]" />
                <span>{STORE_CONFIG.shippingInfo}</span>
              </p>
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-lg font-bold text-[#3B2B2D]">
              Navegación
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#705A5D]">
              <li>
                <a href="#inicio" className="hover:text-[#9B5C65]">
                  Inicio
                </a>
              </li>
              <li>
                <a href="#catalogo" className="hover:text-[#9B5C65]">
                  Catálogo de productos
                </a>
              </li>
              <li>
                <a href="#personalizados" className="hover:text-[#9B5C65]">
                  Pedidos personalizados
                </a>
              </li>
              <li>
                <a href="#galeria" className="hover:text-[#9B5C65]">
                  Galería de trabajos
                </a>
              </li>
              <li>
                <a href="#sobre-elizabeth" className="hover:text-[#9B5C65]">
                  Sobre Elizabeth
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-display text-lg font-bold text-[#3B2B2D]">
              Atención por WhatsApp
            </h3>
            <p className="mt-2 text-sm text-[#705A5D]">
              ¿Deseas cotizar un mantel, gabacha, manta, funda, mantilla o diseño con
              nombre? Escríbele directamente a Alba:
            </p>
            <p className="mt-2 text-sm font-semibold text-[#3B2B2D]">
              WhatsApp: {formatDisplayPhone()}
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <a
                href={buildWhatsAppUrl(getGeneralInquiryMessage())}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#2E7D5B] px-5 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#246348]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Consulta general</span>
              </a>
              <a
                href={buildWhatsAppUrl(getQuoteInquiryMessage())}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#E8DDD0] bg-white px-5 py-2.5 text-xs font-semibold text-[#3B2B2D] transition-colors hover:border-[#B97A82] hover:bg-[#FCECEF]"
              >
                <span>Solicitar cotización</span>
              </a>
              <button
                type="button"
                onClick={onOpenQr}
                className="inline-flex items-center gap-2 rounded-full border border-[#C5A059]/60 bg-white px-5 py-2.5 text-xs font-semibold text-[#3B2B2D] transition-colors hover:border-[#B97A82] hover:bg-[#FCECEF]"
              >
                <QrCode className="h-4 w-4 text-[#B97A82]" />
                <span>Código QR de la tienda</span>
              </button>
            </div>
            <a
              href={STORE_CONFIG.siteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-3 rounded-2xl border border-[#E8DDD0] bg-white p-3 transition-colors hover:border-[#B97A82]"
            >
              <img
                src="/qr/qr-tienda.png"
                alt="Código QR para abrir la tienda en línea"
                className="h-16 w-16 rounded-md"
              />
              <span className="text-xs font-semibold leading-relaxed text-[#5A4447]">
                Escanea y abre la tienda en línea
              </span>
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-[#E8DDD0] pt-6 text-center text-xs text-[#705A5D] sm:flex-row">
          <p>
            © {year} {STORE_CONFIG.brandName}. Todos los derechos reservados.
          </p>
          <p className="inline-flex items-center gap-1">
            <span>Hecho con</span>
            <Heart className="h-3.5 w-3.5 fill-[#B97A82] text-[#B97A82]" />
            <span>para {STORE_CONFIG.ownerName}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
