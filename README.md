# Dibujando con Hilos y Dibujando con el Corazón

Tienda en línea artesanal de **Alba Elizabeth Martínez**, dedicada a la confección y bordado con hilo de manteles, mantas, gabachas, fundas, mantillas y diseños personalizados.

---

## 1. Requisitos e Instalación Local

1. Asegúrate de tener **Node.js** (v18 o superior) instalado.
2. En la carpeta del proyecto, instala las dependencias:

```bash
npm install
```

3. Inicia el servidor de desarrollo local:

```bash
npm run dev
```

4. Para generar la compilación de producción (usada por Vercel):

```bash
npm run build
```

---

## 2. Configurar o Cambiar el Número de WhatsApp

El número de WhatsApp está centralizado en un único archivo:

`src/config/whatsapp.js`

Edita las propiedades `countryCode` (código de país sin `+`, por ejemplo `'503'`, `'506'`, `'502'`, `'507'`, `'52'`) y `localNumber`:

```js
export const WHATSAPP_CONFIG = {
  countryCode: '503', // <-- Coloca aquí el código de país de Alba
  localNumber: '60114395',
  ownerName: 'Alba Elizabeth Martínez',
  brandName: 'Dibujando con Hilos y Dibujando con el Corazón',
};
```

Todos los botones flotantes, tarjetas de productos, detalles y el formulario de pedidos personalizados utilizan automáticamente esta variable central.

---

## 3. Cómo Actualizar Productos, Precios y Fotografías

### Agregar o editar productos y precios
Abre el archivo `src/data/products.json`. Cada producto tiene este formato:

```json
{
  "id": "mantel-floral-artesanal",
  "name": "Mantel Blanco con Guirnalda Floral Bordada",
  "pieceType": "Manteles",
  "category": "Bordados personalizados",
  "price": null,
  "featured": true,
  "isRealWork": false,
  "image": "/images/mantel-gabacha-floral.jpg",
  "description": "Descripción del trabajo artesanal...",
  "customizationOptions": {
    "threads": ["Rosa viejo y verde hoja", "Crema y dorado"],
    "supportsNameOrPhrase": true,
    "estimatedTime": "Se elabora en la medida de tu mesa"
  }
}
```

- **Precios**:
  - Si `"price": null`, la tienda muestra automáticamente **"Consultar precio"**.
  - Si deseas mostrar un precio fijo, coloca el número (por ejemplo `"price": 35` o `"price": 24.5`).
  - Puedes cambiar el símbolo de moneda (`$`, `Q`, `₡`, etc.) en `src/config/store.js`.

### Agregar o cambiar fotografías reales
1. Coloca las nuevas fotografías dentro de la carpeta `public/images/`.
2. Usa nombres sin espacios (por ejemplo: `mantel-rosas-rojas.jpg`).
3. Actualiza la ruta `"image": "/images/mantel-rosas-rojas.jpg"` en `src/data/products.json` y/o `src/data/gallery.json`.

---

## 4. Publicar en GitHub y Desplegar en Vercel

### Paso 1: Subir el código a GitHub
Repositorio: `https://github.com/William-Zelaya/Tienda-Martinez`

En la carpeta del proyecto (`C:\Users\Willian\.gemini\antigravity\scratch\dibujando-con-hilos`) ejecuta:

```bash
git init
git add .
git commit -m "Versión inicial tienda Dibujando con Hilos"
git branch -M main
git remote add origin https://github.com/William-Zelaya/Tienda-Martinez.git
git push -u origin main
```

### Paso 2: Conectar GitHub con Vercel
1. Ingresa a [vercel.com](https://vercel.com) e inicia sesión con tu cuenta de **GitHub**.
2. Haz clic en **Add New... → Project**.
3. Selecciona el repositorio `Tienda-Martinez` y haz clic en **Import**.
4. Verifica que Vercel detecte automáticamente:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Haz clic en **Deploy**. En pocos segundos tendrás tu enlace público `.vercel.app`.

El archivo `vercel.json` ya está incluido para asegurar que todas las rutas funcionen correctamente en producción.

### Paso 3: Cómo actualizar la tienda en el futuro
Cada vez que agregues productos, cambies precios o subas nuevas fotos:

```bash
git add .
git commit -m "Actualización de productos y precios"
git push
```

Vercel detectará el cambio en GitHub y publicará automáticamente la nueva versión en línea.
