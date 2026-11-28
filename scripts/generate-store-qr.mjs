/**
 * Genera el código QR de la tienda en línea apuntando siempre a la URL de Vercel.
 * Uso: node scripts/generate-store-qr.mjs
 */
import { mkdir, writeFile } from 'node:fs/promises';
import QRCode from 'qrcode';

const siteUrl = 'https://tienda-martinez.vercel.app';
const options = {
  margin: 2,
  errorCorrectionLevel: 'M',
  color: { dark: '#3B2B2D', light: '#FFFFFF' },
};

await mkdir('public/qr', { recursive: true });
await QRCode.toFile('public/qr/qr-tienda.png', siteUrl, {
  ...options,
  width: 800,
});
const svg = await QRCode.toString(siteUrl, {
  ...options,
  type: 'svg',
  width: 400,
});
await writeFile('public/qr/qr-tienda.svg', svg);

console.log(`QR de la tienda generado para ${siteUrl}`);
