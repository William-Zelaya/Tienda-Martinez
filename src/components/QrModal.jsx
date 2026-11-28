import React, { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { Download, Globe, MessageCircle, QrCode, X } from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import {
  buildWhatsAppUrl,
  formatDisplayPhone,
  getGeneralInquiryMessage,
} from '../config/whatsapp';

export function QrModal({ isOpen, onClose }) {
  const [mode, setMode] = useState('store'); // 'store' | 'whatsapp'
  const [storeUrl, setStoreUrl] = useState(() =>
    STORE_CONFIG.siteUrl ||
    (typeof window !== 'undefined' ? window.location.origin : '')
  );
  const canvasRef = useRef(null);

  const whatsappUrl = buildWhatsAppUrl(getGeneralInquiryMessage());
  const targetValue = mode === 'store' ? storeUrl.trim() || STORE_CONFIG.siteUrl : whatsappUrl;

  useEffect(() => {
    if (!isOpen || !canvasRef.current || !targetValue) return;
    QRCode.toCanvas(
      canvasRef.current,
      targetValue,
      {
        width: 240,
        margin: 2,
        color: {
          dark: '#3B2B2D',
          light: '#FFFFFF',
        },
        errorCorrectionLevel: 'M',
      },
      (err) => {
        if (err) console.error('Error generando QR:', err);
      }
    );
  }, [isOpen, targetValue]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleDownloadCard = async () => {
    const cardCanvas = document.createElement('canvas');
    cardCanvas.width = 720;
    cardCanvas.height = 920;
    const ctx = cardCanvas.getContext('2d');

    // Fondo crema
    ctx.fillStyle = '#FAF6F0';
    ctx.fillRect(0, 0, cardCanvas.width, cardCanvas.height);

    // Marco dorado interior
    ctx.strokeStyle = '#C5A059';
    ctx.lineWidth = 4;
    ctx.strokeRect(28, 28, cardCanvas.width - 56, cardCanvas.height - 56);

    // Banda superior rosa pastel
    ctx.fillStyle = '#FCECEF';
    ctx.fillRect(32, 32, cardCanvas.width - 64, 175);

    // Títulos
    ctx.textAlign = 'center';
    ctx.fillStyle = '#3B2B2D';
    ctx.font = 'bold 34px Georgia, serif';
    ctx.fillText('Dibujando con Hilos', cardCanvas.width / 2, 95);

    ctx.fillStyle = '#9B5C65';
    ctx.font = 'italic 26px Georgia, serif';
    ctx.fillText('y Dibujando con el Corazón', cardCanvas.width / 2, 135);

    ctx.fillStyle = '#705A5D';
    ctx.font = '600 18px sans-serif';
    ctx.fillText(
      `${STORE_CONFIG.ownerName} · ${STORE_CONFIG.location}`,
      cardCanvas.width / 2,
      178
    );

    // Tarjeta blanca para el QR
    const qrCanvas = document.createElement('canvas');
    await QRCode.toCanvas(qrCanvas, targetValue, {
      width: 440,
      margin: 2,
      color: { dark: '#3B2B2D', light: '#FFFFFF' },
      errorCorrectionLevel: 'M',
    });

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(120, 245, 480, 480);
    ctx.strokeStyle = '#E8DDD0';
    ctx.lineWidth = 2;
    ctx.strokeRect(120, 245, 480, 480);
    ctx.drawImage(qrCanvas, 140, 265, 440, 440);

    // Pie de tarjeta
    ctx.fillStyle = '#3B2B2D';
    ctx.font = 'bold 22px sans-serif';
    ctx.fillText(
      mode === 'store'
        ? 'Escanea para ver nuestra tienda en línea'
        : 'Escanea para escribir por WhatsApp',
      cardCanvas.width / 2,
      775
    );

    ctx.fillStyle = '#9B5C65';
    ctx.font = '600 18px sans-serif';
    ctx.fillText(
      `WhatsApp: ${formatDisplayPhone()} · Envíos Nacionales y USA`,
      cardCanvas.width / 2,
      815
    );

    ctx.fillStyle = '#705A5D';
    ctx.font = '15px sans-serif';
    const labelUrl =
      mode === 'store' ? targetValue : `https://wa.me/50360114395`;
    ctx.fillText(labelUrl.slice(0, 62), cardCanvas.width / 2, 855);

    const link = document.createElement('a');
    link.download =
      mode === 'store'
        ? 'QR-Tienda-Dibujando-con-Hilos.png'
        : 'QR-WhatsApp-Alba-Elizabeth.png';
    link.href = cardCanvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#3B2B2D]/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-3xl border border-[#E8DDD0] bg-[#FAF6F0] p-6 shadow-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar código QR"
          className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#3B2B2D] shadow-xs hover:bg-[#FCECEF]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#C5A059]">
          <QrCode className="h-4 w-4" />
          <span>Compartir Tienda</span>
        </div>
        <h2
          id="qr-modal-title"
          className="mt-1 font-display text-2xl font-bold text-[#3B2B2D]"
        >
          Código QR de la tienda
        </h2>
        <p className="mt-1 text-xs text-[#705A5D]">
          Descárgalo como tarjeta lista para imprimir o compartir en redes sociales.
        </p>

        {/* Selector de modo */}
        <div className="mt-4 grid grid-cols-2 gap-2 rounded-full bg-white p-1 ring-1 ring-[#E8DDD0]">
          <button
            type="button"
            onClick={() => setMode('store')}
            className={`inline-flex items-center justify-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold transition-all ${
              mode === 'store'
                ? 'bg-[#B97A82] text-white shadow-xs'
                : 'text-[#5A4447] hover:bg-[#FCECEF]'
            }`}
          >
            <Globe className="h-3.5 w-3.5" />
            <span>Tienda Web</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('whatsapp')}
            className={`inline-flex items-center justify-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold transition-all ${
              mode === 'whatsapp'
                ? 'bg-[#2E7D5B] text-white shadow-xs'
                : 'text-[#5A4447] hover:bg-[#EBF7F1]'
            }`}
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>WhatsApp Directo</span>
          </button>
        </div>

        {mode === 'store' && (
          <div className="mt-4">
            <label
              htmlFor="qr-store-url"
              className="block text-[11px] font-semibold uppercase tracking-wide text-[#5A4447]"
            >
              Enlace de la tienda (se actualiza solo en Vercel o puedes pegarlo aquí):
            </label>
            <input
              id="qr-store-url"
              type="url"
              value={storeUrl}
              onChange={(e) => setStoreUrl(e.target.value)}
              placeholder="https://tu-tienda.vercel.app"
              className="mt-1 w-full rounded-xl border border-[#E8DDD0] bg-white px-3 py-2 text-xs text-[#3B2B2D] focus:border-[#B97A82] focus:outline-none"
            />
          </div>
        )}

        <div className="mt-5 flex flex-col items-center rounded-2xl border border-[#E8DDD0] bg-white p-5">
          <canvas ref={canvasRef} className="rounded-lg" />
          <p className="mt-2 text-center text-[11px] font-medium text-[#705A5D]">
            {mode === 'store'
              ? 'Apunta al enlace web de la tienda'
              : `Apunta directo al WhatsApp ${formatDisplayPhone()}`}
          </p>
        </div>

        <button
          type="button"
          onClick={handleDownloadCard}
          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#B97A82] px-5 py-3 text-xs font-semibold text-white shadow-md transition-colors hover:bg-[#9B5C65]"
        >
          <Download className="h-4 w-4" />
          <span>Descargar tarjeta QR en PNG</span>
        </button>
      </div>
    </div>
  );
}
