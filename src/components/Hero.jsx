import React from 'react';
import { ArrowRight, Globe, Heart, MapPin, MessageCircle, Sparkles } from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import { buildWhatsAppUrl, getQuoteInquiryMessage } from '../config/whatsapp';

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden linen-pattern pb-16 pt-10 sm:pb-24 sm:pt-14"
    >
      {/* Decoración sutil en tonos pastel y dorado */}
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#F6D8DC]/45 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#E8DDD0]/60 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Columna izquierda */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C5A059]/40 bg-white/90 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#9B5C65] shadow-xs">
            <Sparkles className="h-3.5 w-3.5 text-[#C5A059]" />
            <span>Taller Artesanal de {STORE_CONFIG.ownerName}</span>
          </div>

          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.12] text-[#3B2B2D] sm:text-5xl lg:text-[3.4rem]">
            {STORE_CONFIG.shortBrandName}{' '}
            <span className="italic font-semibold text-[#9B5C65]">
              y Dibujando con el Corazón
            </span>
          </h1>

          <blockquote className="mt-5 border-l-2 border-[#C5A059] pl-4 font-display text-xl italic leading-relaxed text-[#5A4447] sm:text-2xl">
            “{STORE_CONFIG.heroQuote}”
          </blockquote>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#705A5D]">
            Confeccionamos y bordamos con hilo piezas únicas llenas de ternura y detalle:
            <span className="font-semibold text-[#3B2B2D]">
              {' '}
              manteles, mantas, gabachas, sobrefundas, mantillas y diseños personalizados
            </span>{' '}
            elaborados especialmente para ti o para regalar.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <a
              href="#catalogo"
              className="inline-flex items-center gap-2 rounded-full bg-[#B97A82] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#9B5C65] hover:shadow-lg"
            >
              <span>Explorar catálogo</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href="#personalizados"
              className="inline-flex items-center gap-2 rounded-full border border-[#C5A059]/60 bg-white px-6 py-3.5 text-sm font-semibold text-[#3B2B2D] shadow-xs transition-all hover:border-[#B97A82] hover:bg-[#FCECEF]"
            >
              <Heart className="h-4 w-4 text-[#B97A82]" />
              <span>Solicitar un diseño personalizado</span>
            </a>

            <a
              href={buildWhatsAppUrl(getQuoteInquiryMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-[#2E7D5B] transition-colors hover:bg-[#EBF7F1]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Cotizar por WhatsApp</span>
            </a>
          </div>

          {/* Especialidades rápidas */}
          <div className="mt-8 flex flex-wrap gap-2">
            {STORE_CONFIG.specialties.map((item) => (
              <span
                key={item}
                className="rounded-full border border-[#E8DDD0] bg-white/80 px-3 py-1 text-xs font-medium text-[#5A4447]"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="mt-5 inline-flex flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl border border-[#C5A059]/35 bg-white/90 px-4 py-2.5 text-xs font-medium text-[#5A4447] shadow-2xs">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#3B2B2D]">
              <MapPin className="h-3.5 w-3.5 text-[#B97A82]" />
              {STORE_CONFIG.location}
            </span>
            <span className="hidden text-[#C5A059] sm:inline">•</span>
            <span className="inline-flex items-center gap-1.5 text-[#5A4447]">
              <Globe className="h-3.5 w-3.5 text-[#C5A059]" />
              {STORE_CONFIG.shippingInfo}
            </span>
          </div>
        </div>

        {/* Columna derecha: composición fotográfica artesanal */}
        <div className="relative lg:col-span-6">
          <div className="relative mx-auto max-w-xl">
            <div className="overflow-hidden rounded-[2rem] border-4 border-white bg-white shadow-xl ring-1 ring-[#E8DDD0]">
              <img
                src="/images/hero-taller-bordado.jpg"
                alt="Bordado artesanal con flores y corazón en el taller Dibujando con Hilos"
                className="h-[340px] w-full object-cover sm:h-[430px]"
              />
            </div>

            {/* Tarjeta flotante con trabajo real del taller */}
            <div className="mt-4 flex items-center gap-3.5 rounded-2xl border border-[#E8DDD0] bg-white/95 p-3 shadow-lg backdrop-blur-xs sm:absolute sm:-bottom-6 sm:-left-6 sm:mt-0 sm:max-w-xs">
              <img
                src="/images/bordado-quererte-aves.jpg"
                alt="Bordado real de Alba Elizabeth Martínez: Qué bonito es quererte"
                className="h-16 w-16 shrink-0 rounded-xl object-cover ring-1 ring-[#F6D8DC]"
              />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C5A059]">
                  Hecho con hilo y amor
                </p>
                <p className="font-display text-base font-bold text-[#3B2B2D]">
                  Creaciones reales de Alba
                </p>
                <a
                  href="#trabajos-recientes"
                  className="text-xs font-semibold text-[#9B5C65] hover:underline"
                >
                  Ver trabajos recientes →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
