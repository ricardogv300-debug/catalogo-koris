# Catálogo Koris · Galletas de Maíz

Catálogo para que el cliente arme su pedido y lo mande por WhatsApp. Mismo esquema que los catálogos de Madeza y Clinj.

- `/` — catálogo con carrito y botón "Realizar pedido" (abre WhatsApp con el pedido escrito).
- `/imprimir/` — versión A4 de donde sale el PDF (`public/catalogo-koris.pdf`).

## Dónde cambiar cosas
- **WhatsApp, Instagram, link del sitio:** `src/config.ts`
- **Entrega:** ya no hay puntos de entrega fijos; la entrega se acuerda con el cliente por WhatsApp.
- **Envío gratis:** `FREE_SHIPPING` en `src/config.ts` (ahora: desde 5 cajas en total, chicas o surtidas, o desde 3 cajas grandes). La lógica y los textos de "te faltan…" están en `src/lib/shipping.ts`; cada caja dice si es `chica` o `grande` en `src/data/products.ts`. El pedido muestra una barrita que se llena y el mensaje de WhatsApp dice si lleva envío gratis.
- **Canasta:** se guarda en `sessionStorage` (aguanta recargar la página, se borra al cerrar la pestaña). El nombre sí se recuerda (localStorage).
- **Cajas y precios:** `src/data/products.ts` (ahora: 15 pzs $50 y 30 pzs $140, de ejemplo)
- **Fotos:** `public/img/` (web, .webp) y `public/img/print/` (PDF, .jpg)

## Comandos
```
npm install
npm run dev          # ver en local
npm run build        # compilar a dist/
# PDF (con el sitio corriendo en local):
npx vite preview --port 4173
node scripts/make-pdf.mjs http://localhost:4173 https://catalogo-koris.vercel.app
```
Si no tienes el navegador de Playwright: `npx playwright install chromium`.

## Publicar
`vercel --prod` desde esta carpeta (ya trae `vercel.json`).
