import React from 'react';
import { Globe, Heart, MapPin, MessageCircle, Sparkles } from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import { buildWhatsAppUrl, getGeneralInquiryMessage } from '../config/whatsapp';

export function AboutSection() {
  return (
    <section id="sobre-elizabeth" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 rounded-[2.25rem] border border-[#E8DCC6] bg-[#FFFDF9] p-6 shadow-xs sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-12">
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-sm overflow-hidden rounded-3xl border-4 border-white bg-white shadow-lg">
              <img
                src="/images/alba-elizabeth-retrato.jpg"
                alt="Alba Elizabeth Martínez sosteniendo un bordado artesanal con frutas y mensaje bordado"
                className="aspect-[3/4] w-full object-cover object-top"
              />
              <div className="border-t border-[#E8DCC6]/70 bg-white px-5 py-3.5 text-center">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-[#E5A93B]">
                  Emprendimiento artesanal
                </p>
                <p className="font-display text-lg font-bold text-[#243447]">
                  {STORE_CONFIG.ownerName}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#E5A93B]">
              <Heart className="h-3.5 w-3.5" />
              Sobre Elizabeth
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#243447] sm:text-4xl">
              {STORE_CONFIG.ownerName}
            </h2>
            <p className="mt-1 text-sm font-medium text-[#B83952]">
              Creadora de {STORE_CONFIG.brandName}
            </p>

            <blockquote className="mt-6 rounded-2xl border border-[#E8DCC6] bg-white p-6 font-display text-xl italic leading-relaxed text-[#243447] shadow-2xs sm:text-2xl">
              “{STORE_CONFIG.aboutText}”
            </blockquote>

            <div className="mt-4 flex flex-wrap gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E8DCC6] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#243447]">
                <MapPin className="h-3.5 w-3.5 text-[#D94E67]" />
                {STORE_CONFIG.location}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5A93B]/40 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#41556A]">
                <Globe className="h-3.5 w-3.5 text-[#E5A93B]" />
                {STORE_CONFIG.shippingInfo}
              </span>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {STORE_CONFIG.specialties.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 rounded-xl border border-[#E8DCC6] bg-white/80 px-3.5 py-2.5 text-sm font-medium text-[#41556A]"
                >
                  <Sparkles className="h-4 w-4 shrink-0 text-[#E5A93B]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={buildWhatsAppUrl(getGeneralInquiryMessage())}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#D94E67] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#B83952]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Conversar con Alba por WhatsApp</span>
              </a>
              <a
                href="#personalizados"
                className="inline-flex items-center gap-2 rounded-full border border-[#E5A93B]/60 bg-white px-6 py-3 text-sm font-semibold text-[#243447] transition-colors hover:bg-[#FDE9ED]"
              >
                <span>Solicitar trabajo personalizado</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
