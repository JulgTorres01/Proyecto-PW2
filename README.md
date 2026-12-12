# Importaciones Dimahe

Sitio web en español e inglés de Importaciones Dimahe S.A. de C.V.

Hecho con Vite, TypeScript, LESS y Handlebars.

## Cómo correrlo

```bash
npm install
npm run dev      # servidor local en http://localhost:5173
npm run build    # compila a dist/
npm run preview  # prueba la versión compilada
```

## Carpetas

- `index.html`, `productos.html`, `contacto.html`: las páginas
- `src/partials/`: partes reutilizables (encabezado, pie, secciones)
- `src/styles/`: estilos
- `src/ts/`: lógica y datos (marcas, productos, zonas, traducciones)
- `public/images/`: imágenes (ver `GUIA-IMAGENES.md`)

## Publicación

Cada push a `main` publica el sitio en GitHub Pages.
