import React from 'react';
import { MessageCircle, Sparkles } from 'lucide-react';
import { formatPrice } from '../config/store';
import { buildWhatsAppUrl, getProductInquiryMessage } from '../config/whatsapp';

export function RecentWorksSection({ works, onSelectProduct }) {
  if (!works || works.length === 0) return null;

  return (
    <section id="trabajos-recientes" className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#C5A059]">
              <Sparkles className="h-3.5 w-3.5" />
              Trabajos recientes del taller
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#3B2B2D] sm:text-4xl">
              Puntadas reales hechas por Alba
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#705A5D] sm:text-base">
              Fotografías auténticas de bordados realizados con hilo, encajes y dedicación.
              Cada diseño puede adaptarse en colores, tela y nombre.
            </p>
          </div>
          <a
            href="#galeria"
            className="text-sm font-semibold text-[#9B5C65] transition-colors hover:text-[#3B2B2D]"
          >
            Explorar galería completa →
          </a>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {works.map((work) => (
            <article
              key={work.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#E8DDD0] bg-[#FAF6F0] transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <button
                type="button"
                onClick={() => onSelectProduct(work)}
                className="relative aspect-[4/5] w-full overflow-hidden bg-[#F3ECE2] text-left focus:outline-none"
              >
                <img
                  src={work.image}
                  alt={work.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#9B5C65] shadow-xs">
                  {work.pieceType}
                </span>
              </button>

              <div className="flex flex-1 flex-col p-4">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-lg font-bold leading-snug text-[#3B2B2D]">
                    {work.name}
                  </h3>
                  <span className="shrink-0 rounded-full bg-[#FCECEF] px-2.5 py-0.5 text-xs font-bold text-[#9B5C65]">
                    {formatPrice(work.price)}
                  </span>
                </div>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#705A5D]">
                  {work.description}
                </p>

                <div className="mt-auto flex items-center gap-2 pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(work)}
                    className="flex-1 rounded-full border border-[#E8DDD0] bg-white px-3 py-2 text-xs font-semibold text-[#3B2B2D] transition-colors hover:border-[#B97A82] hover:text-[#9B5C65]"
                  >
                    Ver detalles
                  </button>
                  <a
                    href={buildWhatsAppUrl(getProductInquiryMessage(work.name))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-full bg-[#2E7D5B] p-2 text-white transition-colors hover:bg-[#246348]"
                    title={`Consultar ${work.name} por WhatsApp`}
                    aria-label={`Consultar ${work.name} por WhatsApp`}
                  >
                    <MessageCircle className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
