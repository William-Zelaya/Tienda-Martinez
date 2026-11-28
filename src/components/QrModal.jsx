import React, { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { Download, Globe, MessageCircle, QrCode, X } from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import { buildWhatsAppUrl, getGeneralInquiryMessage } from '../config/whatsapp';

export function QrModal({ isOpen, onClose }) {
  const [mode, setMode] = useState('store'); // 'store' | 'whatsapp'
  const canvasRef = useRef(null);

  // La URL se resuelve de forma interna: nunca se muestra ni se puede editar.
  const storeUrl =
    STORE_CONFIG.siteUrl ||
    (typeof window !== 'undefined' ? window.location.origin : '');
  const whatsappUrl = buildWhatsAppUrl(getGeneralInquiryMessage());
  const targetValue = mode === 'store' ? storeUrl : whatsappUrl;

  useEffect(() => {
    if (!isOpen || !canvasRef.current || !targetValue) return;
    QRCode.toCanvas(
      canvasRef.current,
      targetValue,
      {
        width: 240,
        margin: 2,
        color: {
          dark: '#243447',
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

  const handleDownload = async () => {
    const qrCanvas = document.createElement('canvas');
    await QRCode.toCanvas(qrCanvas, targetValue, {
      width: 720,
      margin: 4,
      color: { dark: '#243447', light: '#FFFFFF' },
      errorCorrectionLevel: 'M',
    });

    const link = document.createElement('a');
    link.download =
      mode === 'store'
        ? 'QR-Tienda-Dibujando-con-Hilos.png'
        : 'QR-WhatsApp-Dibujando-con-Hilos.png';
    link.href = qrCanvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#243447]/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-3xl border border-[#E8DCC6] bg-[#FFFDF9] p-6 shadow-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar código QR"
          className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#243447] shadow-xs hover:bg-[#FDE9ED]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#E5A93B]">
          <QrCode className="h-4 w-4" />
          <span>Compartir tienda</span>
        </div>
        <h2
          id="qr-modal-title"
          className="mt-1 font-display text-2xl font-bold text-[#243447]"
        >
          Código QR de la tienda
        </h2>

        {/* Imagen del QR en la cabecera del modal */}
        <div className="mt-5 flex flex-col items-center rounded-2xl border border-[#E8DCC6] bg-white p-5 shadow-xs">
          <canvas ref={canvasRef} className="rounded-lg" />
          <p className="mt-3 text-center text-xs font-medium text-[#41556A]">
            {mode === 'store'
              ? 'Escanea para visitar nuestra tienda'
              : 'Escanea para escribirnos por WhatsApp'}
          </p>
        </div>

        {/* Interruptor superior */}
        <div className="mt-5 grid grid-cols-2 gap-2 rounded-full bg-[#F7F2EA] p-1 ring-1 ring-[#E8DCC6]">
          <button
            type="button"
            onClick={() => setMode('store')}
            className={`inline-flex items-center justify-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold transition-all ${
              mode === 'store'
                ? 'bg-[#D94E67] text-white shadow-xs'
                : 'text-[#41556A] hover:bg-white'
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
                ? 'bg-[#D94E67] text-white shadow-xs'
                : 'text-[#41556A] hover:bg-white'
            }`}
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>WhatsApp Directo</span>
          </button>
        </div>

        <button
          type="button"
          onClick={handleDownload}
          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#D94E67] px-5 py-3 text-xs font-semibold text-white shadow-md transition-colors hover:bg-[#B83952]"
        >
          <Download className="h-4 w-4" />
          <span>Guardar código QR</span>
        </button>
      </div>
    </div>
  );
}
