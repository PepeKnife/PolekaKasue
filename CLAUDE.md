## Personal Wiki (Second Brain)
Reglas globales en `~/.claude/CLAUDE.md` — aplican automáticamente.
Wiki: `C:/Users/Lenovo/Documents/[Personal]/Yo/LLMs/Obsidian-core/Brain`
Contextos: estudio/ · trabajo/ · personal/ · sources/ · entities/ · queries/
- Archivar conocimiento relevante del proyecto en `wiki/trabajo/<proyecto>/`.
- Consultar el wiki antes de responder sobre temas ya trabajados.

---

## Proyecto: Página Web POLEKA KASUÉ

Sitio web estático del observatorio de alta montaña **POLEKA KASUÉ** de la Universidad EIA. Presenta investigación científica sobre glaciología, climatología y ecosistemas de páramo en los Andes Tropicales.

---

## Estructura de archivos

```
Página web/
├── index.html           ← Home / landing page
├── historia.html        ← Historia y cronología del observatorio
├── investigacion.html   ← Línea de investigación: Ecosistemas y Vegetación
├── datos.html           ← Centro de Datos y Ciencia (sensores, mapas)
├── publicaciones.html   ← Repositorio científico (artículos, tesis, ponencias)
├── scroll-animations.js ← Animaciones on-scroll (IntersectionObserver)
└── CLAUDE.md            ← Este archivo
```

---

## Stack técnico

- **HTML** estático, sin framework de JS ni build tools
- **Tailwind CSS** vía CDN (`https://cdn.tailwindcss.com`)
- **Google Fonts**: Space Grotesk (títulos, etiquetas técnicas) + Newsreader (cuerpo narrativo)
- **Material Symbols Outlined** vía Google Fonts (iconos)
- **scroll-animations.js** propio — IntersectionObserver, sin dependencias

---

## Sistema de diseño (High-Altitude Sentinel)

Generado por Stitch. **No modificar colores, tipografía ni espaciado sin pedido explícito.**

### Paleta (Material Design 3 personalizada)
| Token | Valor | Uso |
|---|---|---|
| `primary` | `#001827` | Encabezados, acciones principales |
| `secondary` | `#446557` | Acentos, éxito |
| `tertiary` | `#0f1718` | Fondos oscuros, colección especial |
| `background` | `#f7f9ff` | Fondo general |
| `surface` | `#f7f9ff` | Superficies de tarjetas |
| `surface-container-low` | `#ecf4ff` | Secciones alternas |
| `outline-variant` | `#c3c7cd` | Bordes sutiles |

### Tipografía
- `font-h1` / `font-h2` → Space Grotesk
- `font-narrative-body` / `font-caption` → Newsreader
- `font-technical-label` → Space Grotesk, uppercase, tracking-wider
- `font-data-display` → Space Grotesk, bold, letter-spacing

### Espaciado (custom Tailwind)
- `px-margin` = 48px (márgenes laterales de página)
- `gap-gutter` = 24px (espaciado entre columnas)
- `max-w-container-max` = 1280px (ancho máximo del contenido)

---

## Navbar (igual en todas las páginas)

```html
<nav class="bg-surface/95 dark:bg-on-surface/95 backdrop-blur-md fixed top-0 left-0 right-0 border-b border-outline-variant dark:border-outline z-50 transition-all duration-300">
```

- Logo `POLEKA KASUÉ` → enlace a `index.html`
- Links: Historia · Investigación · Datos · Publicaciones · Aliados
- Derecha: texto "Universidad EIA" (sin link)
- El `<body>` siempre lleva `pt-[72px]` para compensar el navbar fijo

---

## Footer (igual en todas las páginas)

```html
<footer class="bg-surface-container-low border-t border-outline-variant">
```

- Columnas: Logo + descripción | Navegación | Recursos | Contacto
- Copyright: `© 2024 POLEKA KASUÉ. Universidad EIA.`
- Links de navegación en el footer también apuntan a los archivos `.html`

---

## Animaciones on-scroll

`scroll-animations.js` aplica clase `sa-hidden` (opacity 0, translateY 28px) a secciones, tarjetas, títulos e imágenes al cargar, y `sa-visible` cuando entran al viewport (threshold 12%). El navbar y footer están excluidos de las animaciones.

---

## Reglas de edición

1. **No modificar texto ni diseño** salvo pedido explícito del usuario.
2. El navbar y footer son idénticos en las 5 páginas — si se edita uno, editar los 5.
3. Los links del navbar ya están interconectados; mantenerlos al añadir páginas nuevas.
4. `scroll-animations.js` está referenciado al final del `<body>` en todas las páginas.
5. Las imágenes vienen de URLs de Google (lh3.googleusercontent.com) — no reemplazar sin pedido.
6. **Aliados** no tiene página propia aún — el link queda en `href="#"`.
