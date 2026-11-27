import React from 'react';

export function BrandLogo({ compact = false }) {
  return (
    <div className="inline-flex items-center gap-3 select-none">
      <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-[#C5A059]/40">
        <svg
          viewBox="0 0 64 64"
          className="h-10 w-10"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Aro de bordado con puntadas doradas */}
          <circle
            cx="32"
            cy="32"
            r="27"
            stroke="#C5A059"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />
          <circle cx="32" cy="32" r="23" stroke="#E8DDD0" strokeWidth="1.2" />

          {/* Corazón dibujado con hilo rosa viejo */}
          <path
            d="M32 45C32 45 18 36.2 18 26.5C18 22.1 21.4 18.8 25.5 18.8C28.3 18.8 30.7 20.3 32 22.4C33.3 20.3 35.7 18.8 38.5 18.8C42.6 18.8 46 22.1 46 26.5C46 36.2 32 45 32 45Z"
            fill="#FCECEF"
            stroke="#B97A82"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Detalle floral en el corazón */}
          <circle cx="26" cy="26" r="2.3" fill="#F2B8C6" />
          <circle cx="29" cy="24" r="1.8" fill="#B97A82" />
          <path
            d="M23.5 29C25 27.8 27 27.8 28.5 29"
            stroke="#638C5C"
            strokeWidth="1.3"
            strokeLinecap="round"
          />

          {/* Aguja de bordar dorada cruzando suavemente */}
          <path
            d="M44 14L23 39"
            stroke="#9B7733"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <ellipse
            cx="45.2"
            cy="12.6"
            rx="1.6"
            ry="2.5"
            transform="rotate(40 45.2 12.6)"
            stroke="#C5A059"
            strokeWidth="1.3"
            fill="#FFFDF9"
          />

          {/* Hebra fina de hilo saliendo del ojo de la aguja */}
          <path
            d="M46.5 11.5C51 15 52 22 46 26"
            stroke="#B97A82"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeDasharray="2 2"
          />
        </svg>
      </div>

      <div className="flex flex-col leading-tight">
        <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#3B2B2D]">
          Dibujando con Hilos
        </span>
        {!compact && (
          <span className="text-[11px] sm:text-xs font-medium tracking-wide text-[#9B5C65]">
            y Dibujando con el Corazón
          </span>
        )}
      </div>
    </div>
  );
}
