import React, { useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Globe,
  Heart,
  ImagePlus,
  MapPin,
  MessageCircle,
  Send,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import { CUSTOM_WORK_TYPES, THREAD_COLOR_PALETTE } from '../data/categories';
import {
  buildCustomOrderMessage,
  buildWhatsAppUrl,
  getCustomOrderPresetMessage,
} from '../config/whatsapp';

export function CustomOrderSection() {
  const [formData, setFormData] = useState({
    clientName: '',
    workType: CUSTOM_WORK_TYPES[0],
    description: '',
    colors: '',
    deliveryDate: '',
    referenceFileName: '',
  });
  const [selectedSwatches, setSelectedSwatches] = useState([]);
  const [previewUrl, setPreviewUrl] = useState('');
  const [preparedMessage, setPreparedMessage] = useState('');

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const toggleColorSwatch = (colorName) => {
    setSelectedSwatches((prev) => {
      const exists = prev.includes(colorName);
      const next = exists
        ? prev.filter((item) => item !== colorName)
        : [...prev, colorName];
      setFormData((curr) => ({ ...curr, colors: next.join(', ') }));
      return next;
    });
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);
    handleFieldChange('referenceFileName', file.name);
  };

  const clearReferenceImage = () => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setPreviewUrl('');
    handleFieldChange('referenceFileName', '');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = buildCustomOrderMessage(formData);
    setPreparedMessage(message);
    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="personalizados" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Información lateral cálida */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#E5A93B]">
              <Heart className="h-3.5 w-3.5" />
              Diseños a tu medida
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#243447] sm:text-4xl">
              Solicita un pedido personalizado
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#5B6B7C] sm:text-base">
              ¿Tienes en mente un mantel especial, una gabacha con tu nombre, una
              mantilla para bebé o un dibujo bordado con una dedicatoria? Cuéntanos tu
              idea y al enviar el formulario se abrirá WhatsApp con todo listo para que
              Alba te cotice.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E8DCC6] bg-[#FFFDF9] px-3.5 py-1.5 text-xs font-semibold text-[#243447]">
                <MapPin className="h-3.5 w-3.5 text-[#D94E67]" />
                {STORE_CONFIG.location}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5A93B]/40 bg-[#FFFDF9] px-3.5 py-1.5 text-xs font-semibold text-[#41556A]">
                <Globe className="h-3.5 w-3.5 text-[#E5A93B]" />
                {STORE_CONFIG.shippingInfo}
              </span>
            </div>

            <div className="mt-8 space-y-4 rounded-3xl border border-[#E8DCC6] bg-[#FFFDF9] p-6">
              <h3 className="font-display text-xl font-bold text-[#243447]">
                ¿Cómo funciona?
              </h3>
              <ul className="space-y-3 text-sm text-[#41556A]">
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F8D4DC] text-xs font-bold text-[#B83952]">
                    1
                  </span>
                  <span>
                    Completa los detalles de tu pieza, colores preferidos y fecha
                    deseada.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F8D4DC] text-xs font-bold text-[#B83952]">
                    2
                  </span>
                  <span>
                    Si tienes una imagen de referencia, puedes seleccionarla aquí como
                    guía y luego enviarla directo en el chat.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F8D4DC] text-xs font-bold text-[#B83952]">
                    3
                  </span>
                  <span>
                    Al presionar el botón, preparamos automáticamente tu mensaje para
                    conversar directamente con Alba por WhatsApp.
                  </span>
                </li>
              </ul>

              <div className="border-t border-[#E8DCC6] pt-4">
                <a
                  href={buildWhatsAppUrl(getCustomOrderPresetMessage())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#E5A93B]/60 bg-white px-5 py-2.5 text-xs font-semibold text-[#243447] transition-colors hover:border-[#D94E67] hover:bg-[#FDE9ED]"
                >
                  <MessageCircle className="h-4 w-4 text-[#D94E67]" />
                  <span>Prefiero preguntar opciones directo por WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Formulario */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-[#E8DCC6] bg-[#FFFDF9] p-6 shadow-sm sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="clientName"
                    className="block text-xs font-semibold uppercase tracking-wide text-[#41556A]"
                  >
                    Nombre del cliente *
                  </label>
                  <input
                    id="clientName"
                    type="text"
                    required
                    value={formData.clientName}
                    onChange={(e) => handleFieldChange('clientName', e.target.value)}
                    placeholder="Tu nombre completo"
                    className="mt-1.5 w-full rounded-2xl border border-[#E8DCC6] bg-white px-4 py-3 text-sm text-[#243447] placeholder:text-[#8696A6] focus:border-[#D94E67] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="workType"
                    className="block text-xs font-semibold uppercase tracking-wide text-[#41556A]"
                  >
                    Tipo de trabajo *
                  </label>
                  <select
                    id="workType"
                    required
                    value={formData.workType}
                    onChange={(e) => handleFieldChange('workType', e.target.value)}
                    className="mt-1.5 w-full rounded-2xl border border-[#E8DCC6] bg-white px-4 py-3 text-sm text-[#243447] focus:border-[#D94E67] focus:outline-none"
                  >
                    {CUSTOM_WORK_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="description"
                  className="block text-xs font-semibold uppercase tracking-wide text-[#41556A]"
                >
                  Descripción del diseño *
                </label>
                <textarea
                  id="description"
                  required
                  rows={4}
                  value={formData.description}
                  onChange={(e) => handleFieldChange('description', e.target.value)}
                  placeholder="Cuéntanos qué deseas bordar: flores, corazones, aves, nombre o frase especial, medida aproximada..."
                  className="mt-1.5 w-full rounded-2xl border border-[#E8DCC6] bg-white px-4 py-3 text-sm text-[#243447] placeholder:text-[#8696A6] focus:border-[#D94E67] focus:outline-none"
                />
              </div>

              {/* Colores deseados */}
              <div className="mt-5">
                <label
                  htmlFor="colors"
                  className="block text-xs font-semibold uppercase tracking-wide text-[#41556A]"
                >
                  Colores deseados
                </label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {THREAD_COLOR_PALETTE.map((swatch) => {
                    const active = selectedSwatches.includes(swatch.name);
                    return (
                      <button
                        key={swatch.name}
                        type="button"
                        onClick={() => toggleColorSwatch(swatch.name)}
                        className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                          active
                            ? 'bg-[#243447] text-white shadow-xs'
                            : 'border border-[#E8DCC6] bg-white text-[#41556A] hover:border-[#D94E67]'
                        }`}
                      >
                        <span
                          className="h-3 w-3 rounded-full ring-1 ring-black/15"
                          style={{ backgroundColor: swatch.hex }}
                        />
                        <span>{swatch.name}</span>
                      </button>
                    );
                  })}
                </div>
                <input
                  id="colors"
                  type="text"
                  value={formData.colors}
                  onChange={(e) => handleFieldChange('colors', e.target.value)}
                  placeholder="También puedes escribir tu combinación ideal (ej. tela blanca con hilos rosa y dorado)"
                  className="mt-2.5 w-full rounded-2xl border border-[#E8DCC6] bg-white px-4 py-2.5 text-sm text-[#243447] placeholder:text-[#8696A6] focus:border-[#D94E67] focus:outline-none"
                />
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="deliveryDate"
                    className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[#41556A]"
                  >
                    <Calendar className="h-3.5 w-3.5 text-[#D94E67]" />
                    <span>Fecha de entrega deseada</span>
                  </label>
                  <input
                    id="deliveryDate"
                    type="date"
                    value={formData.deliveryDate}
                    onChange={(e) => handleFieldChange('deliveryDate', e.target.value)}
                    className="mt-1.5 w-full rounded-2xl border border-[#E8DCC6] bg-white px-4 py-3 text-sm text-[#243447] focus:border-[#D94E67] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="referenceImage"
                    className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[#41556A]"
                  >
                    <ImagePlus className="h-3.5 w-3.5 text-[#D94E67]" />
                    <span>Imagen de referencia (opcional)</span>
                  </label>
                  <label
                    htmlFor="referenceImage"
                    className="mt-1.5 flex cursor-pointer items-center justify-between rounded-2xl border border-dashed border-[#E5A93B]/70 bg-white px-4 py-2.5 text-xs font-medium text-[#41556A] transition-colors hover:border-[#D94E67] hover:bg-[#FDE9ED]/40"
                  >
                    <span className="truncate">
                      {formData.referenceFileName || 'Seleccionar foto o boceto...'}
                    </span>
                    <span className="ml-2 shrink-0 rounded-full bg-[#FDE9ED] px-2.5 py-1 text-[11px] font-semibold text-[#B83952]">
                      Subir
                    </span>
                  </label>
                  <input
                    id="referenceImage"
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                </div>
              </div>

              {previewUrl && (
                <div className="mt-4 flex items-center gap-4 rounded-2xl border border-[#E8DCC6] bg-white p-3">
                  <img
                    src={previewUrl}
                    alt="Vista previa de referencia"
                    className="h-16 w-16 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-semibold text-[#243447]">
                      {formData.referenceFileName}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#5B6B7C]">
                      Recuerda adjuntar esta misma foto cuando se abra el chat de WhatsApp
                      con Alba.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={clearReferenceImage}
                    aria-label="Quitar imagen de referencia"
                    className="rounded-full p-2 text-[#B83952] hover:bg-[#FDE9ED]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              )}

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="submit"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#D94E67] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#B83952] hover:shadow-lg"
                >
                  <Send className="h-4 w-4" />
                  <span>Enviar pedido por WhatsApp</span>
                </button>
              </div>

              {preparedMessage && (
                <div className="mt-5 rounded-2xl border border-[#D94E67]/30 bg-[#FDE9ED] p-4 text-xs text-[#243447]">
                  <div className="flex items-center gap-2 font-bold">
                    <CheckCircle2 className="h-4 w-4 text-[#D94E67]" />
                    <span>¡Mensaje preparado para Alba!</span>
                  </div>
                  <p className="mt-1 text-[#5B6B7C]">
                    Si no se abrió WhatsApp automáticamente, haz clic en el botón de abajo:
                  </p>
                  <pre className="mt-2 whitespace-pre-wrap rounded-xl bg-white/80 p-3 font-sans text-[11px] text-[#243447]">
                    {preparedMessage}
                  </pre>
                  <a
                    href={buildWhatsAppUrl(preparedMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#D94E67] px-4 py-2 text-xs font-semibold text-white hover:bg-[#B83952]"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Abrir WhatsApp ahora</span>
                  </a>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
