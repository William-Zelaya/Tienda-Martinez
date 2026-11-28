import React from 'react';
import { Eye, MessageCircle } from 'lucide-react';
import { formatPrice } from '../config/store';
import { buildWhatsAppUrl, getProductInquiryMessage } from '../config/whatsapp';

export function ProductCard({ product, onSelect }) {
  const priceLabel = formatPrice(product.price);
  const hasNumericPrice =
    product.price !== null && product.price !== undefined && product.price !== '';

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-[#E8DCC6] bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#F7F2EA]">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#B83952] shadow-xs">
            {product.category}
          </span>
          {product.isRealWork && (
            <span className="rounded-full bg-[#243447]/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-[#FFFDF9]">
              Trabajo real
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => onSelect(product)}
          className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#243447] shadow-md transition-all hover:bg-[#FDE9ED] hover:text-[#B83952]"
        >
          <Eye className="h-3.5 w-3.5" />
          <span>Ver detalle</span>
        </button>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#E5A93B]">
          <span>{product.pieceType}</span>
          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
              hasNumericPrice
                ? 'bg-[#FDE9ED] text-[#B83952]'
                : 'bg-[#FFFDF9] text-[#5B6B7C] ring-1 ring-[#E8DCC6]'
            }`}
          >
            {priceLabel}
          </span>
        </div>

        <h3
          onClick={() => onSelect(product)}
          className="mt-2 cursor-pointer font-display text-xl font-bold leading-snug text-[#243447] transition-colors hover:text-[#B83952]"
        >
          {product.name}
        </h3>

        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#5B6B7C]">
          {product.description}
        </p>

        <div className="mt-auto flex flex-col gap-2 pt-5 sm:flex-row">
          <a
            href={buildWhatsAppUrl(getProductInquiryMessage(product.name))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#D94E67] px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#B83952]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Consultar por WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => onSelect(product)}
            className="inline-flex items-center justify-center rounded-full border border-[#E8DCC6] bg-[#FFFDF9] px-4 py-2.5 text-xs font-semibold text-[#243447] transition-colors hover:border-[#D94E67] hover:bg-[#FDE9ED]"
          >
            Opciones
          </button>
        </div>
      </div>
    </article>
  );
}
