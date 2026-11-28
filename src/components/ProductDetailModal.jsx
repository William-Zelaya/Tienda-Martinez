import React, { useEffect, useState } from 'react';
import { Check, MessageCircle, Palette, Sparkles, X } from 'lucide-react';
import { formatPrice } from '../config/store';
import {
  buildWhatsAppUrl,
  getAvailabilityInquiryMessage,
  getProductInquiryMessage,
} from '../config/whatsapp';

export function ProductDetailModal({ product, onClose }) {
  const [selectedColor, setSelectedColor] = useState('');
  const [customText, setCustomText] = useState('');

  useEffect(() => {
    if (product) {
      setSelectedColor(product.customizationOptions?.threads?.[0] || '');
      setCustomText('');
    }
  }, [product]);

  useEffect(() => {
    if (!product) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const priceText = formatPrice(product.price);
  const threads = product.customizationOptions?.threads || [];

  const whatsappRequestUrl = buildWhatsAppUrl(
    getProductInquiryMessage(product.name, {
      color: selectedColor,
      customText: customText.trim(),
    })
  );

  const whatsappAvailabilityUrl = buildWhatsAppUrl(
    getAvailabilityInquiryMessage(product.name, {
      color: selectedColor,
      customText: customText.trim(),
    })
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#243447]/60 p-3 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[#E8DCC6] bg-[#FFFDF9] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar ventana"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#243447] shadow-md transition-colors hover:bg-[#FDE9ED] hover:text-[#B83952]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid md:grid-cols-12">
          {/* Imagen grande */}
          <div className="relative bg-[#F7F2EA] md:col-span-6">
            <img
              src={product.image}
              alt={product.name}
              className="h-72 w-full object-cover sm:h-96 md:h-full md:min-h-[460px]"
            />
            <div className="absolute left-4 top-4 flex flex-wrap gap-2">
              <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[#B83952] shadow-xs">
                {product.category}
              </span>
              {product.isRealWork && (
                <span className="rounded-full bg-[#243447]/85 px-3 py-1 text-xs font-semibold text-[#FFFDF9]">
                  Foto real del taller
                </span>
              )}
            </div>
          </div>

          {/* Información y personalización */}
          <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#E5A93B]">
                {product.pieceType}
              </p>
              <h2
                id="product-modal-title"
                className="mt-1 font-display text-2xl font-bold leading-tight text-[#243447] sm:text-3xl"
              >
                {product.name}
              </h2>

              <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-bold text-[#B83952] ring-1 ring-[#E8DCC6]">
                <span>Precio:</span>
                <span>{priceText}</span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#41556A]">
                {product.description}
              </p>

              {/* Opciones de personalización */}
              <div className="mt-6 rounded-2xl border border-[#E8DCC6] bg-white p-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#243447]">
                  <Palette className="h-4 w-4 text-[#D94E67]" />
                  <span>Opciones de personalización</span>
                </div>

                {threads.length > 0 && (
                  <div className="mt-3">
                    <p className="text-xs font-medium text-[#5B6B7C]">
                      Tonos de hilo sugeridos:
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {threads.map((thread) => {
                        const isSelected = selectedColor === thread;
                        return (
                          <button
                            key={thread}
                            type="button"
                            onClick={() => setSelectedColor(thread)}
                            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                              isSelected
                                ? 'bg-[#D94E67] text-white shadow-xs'
                                : 'border border-[#E8DCC6] bg-[#FFFDF9] text-[#41556A] hover:border-[#D94E67]'
                            }`}
                          >
                            {isSelected && <Check className="h-3 w-3" />}
                            <span>{thread}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {product.customizationOptions?.supportsNameOrPhrase && (
                  <div className="mt-4">
                    <label
                      htmlFor="modal-custom-text"
                      className="block text-xs font-medium text-[#5B6B7C]"
                    >
                      Nombre, iniciales o frase opcional para bordar:
                    </label>
                    <input
                      id="modal-custom-text"
                      type="text"
                      value={customText}
                      onChange={(e) => setCustomText(e.target.value)}
                      placeholder="Ej. Familia Martínez, Sofía, Feliz Día..."
                      className="mt-1.5 w-full rounded-xl border border-[#E8DCC6] bg-[#FFFDF9] px-3 py-2 text-sm text-[#243447] placeholder:text-[#8696A6] focus:border-[#D94E67] focus:bg-white focus:outline-none"
                    />
                  </div>
                )}

                {product.customizationOptions?.estimatedTime && (
                  <p className="mt-3 flex items-center gap-1.5 text-xs text-[#5B6B7C]">
                    <Sparkles className="h-3.5 w-3.5 text-[#E5A93B]" />
                    <span>{product.customizationOptions.estimatedTime}</span>
                  </p>
                )}
              </div>
            </div>

            {/* Botones de acción */}
            <div className="mt-6 flex flex-col gap-2.5">
              <a
                href={whatsappRequestUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#D94E67] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#B83952]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Solicitar por WhatsApp</span>
              </a>

              <a
                href={whatsappAvailabilityUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#E5A93B]/60 bg-white px-6 py-3 text-sm font-semibold text-[#243447] transition-all hover:border-[#D94E67] hover:bg-[#FDE9ED]"
              >
                <span>Consultar disponibilidad</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
