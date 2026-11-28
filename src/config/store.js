/**
 * Configuración general de la tienda.
 * Cuando Alba defina sus precios en products.json, ajusta aquí la moneda.
 */
export const STORE_CONFIG = {
  brandName: 'Dibujando con Hilos y Dibujando con el Corazón',
  shortBrandName: 'Dibujando con Hilos',
  ownerName: 'Alba Elizabeth Martínez',
  heroQuote:
    'Cada puntada cuenta una historia y cada hilo lleva un poquito de corazón',
  aboutText:
    'Cada creación nace de la pasión por el arte de transformar hilos en detalles especiales. En cada puntada ponemos dedicación, creatividad y mucho corazón.',
  location: 'Santa Ana, El Salvador',
  shippingInfo: 'Pedidos nacionales en El Salvador e internacionales a USA',
  siteUrl: 'https://tienda-martinez.vercel.app',
  currencySymbol: '$',
  currencyCode: 'USD',
  specialties: [
    'Manteles bordados (desde $60)',
    'Mantas artesanales ($12)',
    'Mantillas para bebé ($8)',
    'Gabachas con hilo ($6)',
    'Sobrefundas personalizadas ($6)',
    'Diseños con nombres e hilos',
  ],
};

export function formatPrice(price) {
  if (price === null || price === undefined || price === '') {
    return 'Consultar precio';
  }
  const numeric = Number(price);
  if (Number.isNaN(numeric)) {
    return String(price);
  }
  return `${STORE_CONFIG.currencySymbol}${numeric.toFixed(2)}`;
}
