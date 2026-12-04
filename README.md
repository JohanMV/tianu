# TIANU

Vista privada para revisión comercial. El catálogo y los datos operativos son los de la plantilla de Pisada Urbana; verificar inventario, fotos, precios, contacto y entrega antes de compartir con terceros.

Escaparate de zapatillas urbanas orientado a Perú. Es un sitio estático con React, Vite, TypeScript estricto y pnpm.

## Ejecutar

Con Node.js 22.18+ o 24+ y pnpm 11:

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm test
pnpm build
pnpm test:static
pnpm preview
```

La compilación para alojamiento estático queda en `dist/`. Incluye un `index.html` físico para la portada, la tienda, cada categoría y cada ficha de producto, con enlaces canónicos y metadatos por página. El servidor estático solo necesita servir `index.html` de cada directorio; no requiere redirección global ni un backend.

## Catálogo y pedidos

- `src/features/catalog/catalog.ts` contiene modelos, precios en PEN, tallas EU, filtros y el destino de WhatsApp.
- `public/img/` contiene los WebP de la tienda. Cada ficha tiene una imagen principal, una vista de frente y una vista posterior.
- El carrito conserva variantes localmente en el navegador. No reserva stock ni procesa pagos.
- Los botones de WhatsApp abren un mensaje con las tallas, las cantidades y el subtotal. La persona decide si lo envía.
- Para una puesta en producción, configura el número propio del comercio, catálogo, stock, precios, fotografías y políticas reales. Comprueba el flujo desde móvil.

Consulta `public/THIRD-PARTY-NOTICES.txt` para ver la licencia del icono de WhatsApp.

### Vista previa al compartir enlaces

En Vercel, habilita la exposición de variables de entorno del sistema para que
el build use `VITE_VERCEL_PROJECT_PRODUCTION_URL` o
`VERCEL_PROJECT_PRODUCTION_URL` (nombres de dominio sin protocolo). Si el
dominio correcto no coincide con el automático, o para alojamientos distintos,
define `SITE_URL` con el origen HTTPS exacto del sitio, sin una ruta, por
ejemplo `SITE_URL=https://tu-dominio.com pnpm build`. `SITE_URL` tiene
prioridad. Un build local sin estas variables omite los metadatos sociales.
