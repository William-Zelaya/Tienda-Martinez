/**
 * Configuración central de WhatsApp para Alba Elizabeth Martínez.
 *
 * Para actualizar el número o agregar/cambiar el código de país:
 * Edita únicamente `countryCode` y `localNumber` aquí abajo.
 * Todos los botones de la tienda utilizan esta configuración central.
 */
export const WHATSAPP_CONFIG = {
  // Código de país sin símbolo '+' (503 = El Salvador)
  countryCode: '503',
  // Número de WhatsApp de Alba Elizabeth Martínez
  localNumber: '60114395',
  ownerName: 'Alba Elizabeth Martínez',
  brandName: 'Dibujando con Hilos y Dibujando con el Corazón',
};

/**
 * Devuelve el número completo solo con dígitos para usar en https://wa.me/NUMERO
 */
export function getWhatsAppNumber() {
  const code = String(WHATSAPP_CONFIG.countryCode || '').replace(/\D/g, '');
  const local = String(WHATSAPP_CONFIG.localNumber || '').replace(/\D/g, '');
  return `${code}${local}`;
}

export function hasCountryCode() {
  return String(WHATSAPP_CONFIG.countryCode || '').replace(/\D/g, '').length > 0;
}

export function formatDisplayPhone() {
  const code = String(WHATSAPP_CONFIG.countryCode || '').replace(/\D/g, '');
  const local = String(WHATSAPP_CONFIG.localNumber || '').replace(/\D/g, '');
  return code ? `+${code} ${local}` : local;
}

/**
 * Genera el enlace oficial https://wa.me/NUMERO?text=...
 */
export function buildWhatsAppUrl(message) {
  const number = getWhatsAppNumber();
  const baseUrl = `https://wa.me/${number}`;
  if (!message) return baseUrl;
  return `${baseUrl}?text=${encodeURIComponent(message)}`;
}

/**
 * Mensajes automáticos personalizados
 */
export function getGeneralInquiryMessage() {
  return `Hola Alba, vi tu tienda ${WHATSAPP_CONFIG.brandName} y quisiera obtener más información sobre tus trabajos.`;
}

export function getProductInquiryMessage(productName, options = {}) {
  const parts = [
    `Hola Alba, estoy interesado/a en el producto ${productName}. ¿Podrías darme más información y su precio?`,
  ];

  if (options.color) {
    parts.push(`Color de hilo preferido: ${options.color}`);
  }
  if (options.customText) {
    parts.push(`Texto o nombre deseado: ${options.customText}`);
  }
  if (options.notes) {
    parts.push(`Detalle adicional: ${options.notes}`);
  }

  return parts.join('\n');
}

export function getAvailabilityInquiryMessage(productName, options = {}) {
  const parts = [
    `Hola Alba, quisiera consultar la disponibilidad del producto ${productName} y las opciones de personalización.`,
  ];
  if (options.color) {
    parts.push(`Color de interés: ${options.color}`);
  }
  if (options.customText) {
    parts.push(`Personalización deseada: ${options.customText}`);
  }
  return parts.join('\n');
}

export function getCustomOrderPresetMessage() {
  return 'Hola Alba, quisiera solicitar un diseño personalizado. Me gustaría recibir información sobre las opciones disponibles.';
}

export function getQuoteInquiryMessage() {
  return `Hola Alba, me gustaría solicitar una cotización para un bordado artesanal en ${WHATSAPP_CONFIG.brandName}.`;
}

export function buildCustomOrderMessage(formData) {
  const lines = [
    `Hola Alba, quisiera solicitar un pedido personalizado en ${WHATSAPP_CONFIG.brandName}:`,
    '',
    `• Nombre del cliente: ${formData.clientName || 'No especificado'}`,
    `• Tipo de trabajo: ${formData.workType || 'No especificado'}`,
    `• Descripción del diseño: ${formData.description || 'No especificada'}`,
    `• Colores deseados: ${formData.colors || 'A convenir contigo'}`,
    `• Fecha de entrega deseada: ${formData.deliveryDate || 'Flexible'}`,
  ];

  if (formData.referenceFileName) {
    lines.push(
      `• Imagen de referencia: ${formData.referenceFileName} (te la envío adjunta por este chat)`
    );
  }

  lines.push('', '¡Muchas gracias! Quedo atento/a a tu respuesta.');
  return lines.join('\n');
}
