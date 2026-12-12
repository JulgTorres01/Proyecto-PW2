# Guía Rápida para Colocar tus Imágenes

Todas las imágenes del sitio se guardan dentro de `public/images/`. Vite las sirve automáticamente desde `/images/...`.

## 1. Banner Principal (Hero)
- **Carpeta:** `public/images/hero/`
- **Archivo sugerido:** `hero-dimahe.jpg` (1920x900 px)
- **Dónde referenciarla:** `src/partials/hero.hbs` (busca el comentario `<!-- IMAGEN HERO -->`)

## 2. Logos de Marcas (Carrusel y Directorio)
- **Carpeta:** `public/images/brands/`
- **Ejemplos:** `aisin.png`, `denso.png`, `exedy.png`, `555j.png`, `gmb.png`, `koyo.png` (fondo transparente PNG, 400x200 px)
- **Dónde referenciarlas:** `src/ts/data/brands.ts` en el campo `image: '/images/brands/aisin.png'` de cada marca.
- *Nota:* Mientras no subas el archivo, la tarjeta muestra automáticamente el nombre de la marca con estilo limpio (sin íconos rotos).

## 3. Fotos de Categorías de Productos (Carrusel Principal y Catálogo)
- **Carpeta:** `public/images/categories/`
- **Archivos:** `motor.png`, `transmision.png`, `suspension.png`, `frenos.png`, `rodamientos.png`, `electrico.png` (600x450 px)
- **Dónde referenciarlas:** `src/ts/data/products.ts` en `PRODUCT_CATEGORIES` (campo `image`).

## 4. Fotos Individuales de Repuestos
- **Carpeta:** `public/images/products/`
- **Ejemplo:** `balinera-de-rueda.jpg`, `disco-clutch.jpg` (500x380 px)
- **Dónde referenciarlas:** `src/ts/data/products.ts` en `PRODUCTS_CATALOG` (campo `image` de cada repuesto).

## 5. Banner Corporativo (Nosotros / Misión y Visión)
- **Carpeta:** `public/images/about/`
- **Archivo sugerido:** `sede-dimahe.jpg` (1600x600 px — foto de bodega, oficinas o equipo)
- **Dónde referenciarla:** `src/partials/about-concept.hbs` (busca el comentario `<!-- IMAGEN BANNER NOSOTROS -->`)

## 6. Novedades (News Topics)
- **Carpeta:** `public/images/news/`
- **Archivos sugeridos:** `noticia-1.jpg`, `noticia-2.jpg`, `noticia-3.jpg` (800x500 px)
- **Dónde referenciarlas:** `src/partials/news-section.hbs` (busca los comentarios `<!-- IMAGEN NOTICIA 1 / 2 / 3 -->`)
