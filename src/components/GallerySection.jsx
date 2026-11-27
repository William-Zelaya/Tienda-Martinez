import React, { useMemo, useState } from 'react';
import { Camera, Expand, MessageCircle, X } from 'lucide-react';
import { buildWhatsAppUrl, getProductInquiryMessage } from '../config/whatsapp';

export function GallerySection({ items }) {
  const [activeFilter, setActiveFilter] = useState('Todas');
  const [lightboxItem, setLightboxItem] = useState(null);

  const filterTabs = useMemo(() => {
    const categories = Array.from(new Set(items.map((item) => item.category)));
    return ['Todas', 'Trabajos reales', ...categories];
  }, [items]);

  const visibleItems = useMemo(() => {
    if (activeFilter === 'Todas') return items;
    if (activeFilter === 'Trabajos reales') {
      return items.filter((item) => item.isRealWork);
    }
    return items.filter((item) => item.category === activeFilter);
  }, [items, activeFilter]);

  return (
    <section id="galeria" className="linen-pattern py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#C5A059]">
            <Camera className="h-3.5 w-3.5" />
            Galería de Trabajos
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#3B2B2D] sm:text-5xl">
            Cada hilo refleja un detalle único
          </h2>
          <p className="mt-3 text-sm text-[#705A5D] sm:text-base">
            Explora nuestras piezas bordadas y clasifícalas por categoría. Toca cualquier
            fotografía para verla en detalle.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {filterTabs.map((tab) => {
            const active = activeFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveFilter(tab)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                  active
                    ? 'bg-[#B97A82] text-white shadow-xs'
                    : 'border border-[#E8DDD0] bg-white text-[#5A4447] hover:border-[#B97A82] hover:bg-[#FCECEF]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => (
            <figure
              key={item.id}
              className="group relative overflow-hidden rounded-3xl border border-[#E8DDD0] bg-white shadow-xs transition-all hover:-translate-y-1 hover:shadow-xl"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(item)}
                className="relative block aspect-[4/3] w-full overflow-hidden bg-[#F3ECE2] text-left focus:outline-none"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3B2B2D]/60 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-95" />
                <span className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#3B2B2D] shadow-sm transition-transform group-hover:scale-105">
                  <Expand className="h-4 w-4" />
                </span>
                <figcaption className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <span className="inline-block rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider backdrop-blur-xs">
                    {item.category}
                  </span>
                  <h3 className="mt-1 font-display text-xl font-bold leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 line-clamp-2 text-xs text-white/90">
                    {item.caption}
                  </p>
                </figcaption>
              </button>
            </figure>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#3B2B2D]/80 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-3xl bg-[#FAF6F0] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Cerrar imagen"
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#3B2B2D] shadow-md hover:bg-[#FCECEF]"
            >
              <X className="h-5 w-5" />
            </button>

            <img
              src={lightboxItem.image}
              alt={lightboxItem.title}
              className="max-h-[65vh] w-full bg-[#F3ECE2] object-contain"
            />

            <div className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#C5A059]">
                  {lightboxItem.category} · {lightboxItem.pieceType}
                </span>
                <h3 className="mt-1 font-display text-2xl font-bold text-[#3B2B2D]">
                  {lightboxItem.title}
                </h3>
                <p className="mt-1 text-sm text-[#705A5D]">{lightboxItem.caption}</p>
              </div>
              <a
                href={buildWhatsAppUrl(getProductInquiryMessage(lightboxItem.title))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#B97A82] px-5 py-3 text-xs font-semibold text-white shadow-sm hover:bg-[#9B5C65]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Quiero uno similar</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
