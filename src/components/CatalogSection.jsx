import React, { useMemo, useState } from 'react';
import { MessageCircle, Search, Sparkles, X } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '../data/categories';
import { ProductCard } from './ProductCard';
import { buildWhatsAppUrl, getCustomOrderPresetMessage } from '../config/whatsapp';

export function CatalogSection({ products, onSelectProduct }) {
  const [selectedCategory, setSelectedCategory] = useState('Todas');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === 'Todas' || product.category === selectedCategory;

      if (!matchesCategory) return false;
      if (!query) return true;

      return (
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        (product.pieceType && product.pieceType.toLowerCase().includes(query))
      );
    });
  }, [products, selectedCategory, searchTerm]);

  return (
    <section id="catalogo" className="linen-pattern py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#E5A93B]">
            <Sparkles className="h-3.5 w-3.5" />
            Catálogo Artesanal
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#243447] sm:text-5xl">
            Creaciones bordadas con hilo y dedicación
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5B6B7C] sm:text-base">
            Explora manteles, mantas, gabachas, sobrefundas, mantillas y bordados
            personalizados. Cada pieza se adapta a los colores, medidas y nombres que
            desees.
          </p>
        </div>

        {/* Buscador y Filtros */}
        <div className="mt-10 rounded-3xl border border-[#E8DCC6] bg-white/90 p-4 shadow-xs sm:p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="relative flex-1 md:max-w-md">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B83952]" />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar mantel, gabacha, sobrefunda, manta, mantilla..."
                aria-label="Buscar productos"
                className="w-full rounded-full border border-[#E8DCC6] bg-[#FFFDF9] py-2.5 pl-11 pr-10 text-sm text-[#243447] placeholder:text-[#8696A6] focus:border-[#D94E67] focus:bg-white focus:outline-none"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm('')}
                  aria-label="Limpiar búsqueda"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#5B6B7C] hover:bg-[#FDE9ED]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <p className="text-xs font-medium text-[#5B6B7C]">
              Mostrando{' '}
              <span className="font-bold text-[#243447]">{filteredProducts.length}</span>{' '}
              {filteredProducts.length === 1 ? 'diseño' : 'diseños'}
            </p>
          </div>

          {/* Botones de categorías */}
          <div
            className="mt-4 flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filtrar por categoría"
          >
            {PRODUCT_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                    active
                      ? 'bg-[#D94E67] text-white shadow-xs'
                      : 'border border-[#E8DCC6] bg-[#FFFDF9] text-[#41556A] hover:border-[#D94E67] hover:bg-[#FDE9ED]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid de productos */}
        {filteredProducts.length > 0 ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={onSelectProduct}
              />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-3xl border border-dashed border-[#E5A93B]/60 bg-white/80 p-10 text-center">
            <h3 className="font-display text-2xl font-bold text-[#243447]">
              ¿Buscas un diseño diferente?
            </h3>
            <p className="mx-auto mt-2 max-w-lg text-sm text-[#5B6B7C]">
              No encontramos coincidencias exactas para tu búsqueda actual, pero Alba realiza
              bordados totalmente personalizados bajo pedido.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('Todas');
                  setSearchTerm('');
                }}
                className="rounded-full border border-[#E8DCC6] bg-[#FFFDF9] px-5 py-2.5 text-xs font-semibold text-[#243447] hover:bg-[#FDE9ED]"
              >
                Ver todo el catálogo
              </button>
              <a
                href={buildWhatsAppUrl(getCustomOrderPresetMessage())}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#D94E67] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#B83952]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Pedir diseño por WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
