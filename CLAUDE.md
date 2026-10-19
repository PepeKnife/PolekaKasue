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
poleka/
├── index.html           ← Home / landing page
├── historia.html        ← Historia y cronología del observatorio
├── investigacion.html   ← Línea de investigación: Ecosistemas y Vegetación
├── datos.html           ← Centro de Datos (hero + grilla de tarjetas-foto, estilo NWT LTER)
├── datos-clima.html     ← Subpágina de variable: Registros Climáticos (plantilla para otras variables; fuera del navbar)
├── publicaciones.html   ← Repositorio científico (artículos, tesis, ponencias)
├── tailwind-config.js   ← Tokens de diseño — fuente única, cargado tras el CDN en todas las páginas
├── scroll-animations.js ← Animaciones on-scroll (IntersectionObserver)
├── mobile-nav.js        ← Menú móvil (< 1024px)
├── line-chart.js        ← Gráficas de líneas SVG (datos-clima.html)
├── inspo/               ← Capturas de referencia (nwt.lternet.edu)
└── CLAUDE.md            ← Este archivo
```

---

## Stack técnico

- **HTML** estático, sin framework de JS ni build tools
- **Tailwind CSS** vía CDN + `tailwind-config.js` compartido (no duplicar config inline)
- **Google Fonts**: Bricolage Grotesque (títulos) + Figtree (cuerpo, navegación, etiquetas)
- **Material Symbols Outlined**: solo íconos funcionales en `publicaciones.html` (buscar, descargar, paginación); no añadir íconos decorativos
- **scroll-animations.js** propio — IntersectionObserver, sin dependencias

---

## Sistema de diseño (cálido, inspirado en Niwot Ridge LTER)

Rediseño pedido por el usuario (oct 2026): estructura tipo NWT (hero con foto, tarjetas-foto, páginas por variable) con tono **cálido, amable y vivo**, sin perder el foco de investigación. No modificar sin pedido explícito.

### Paleta (`tailwind-config.js`)
| Token | Valor | Uso |
|---|---|---|
| `paper` | `#FBF7EF` | Fondo crema |
| `card` | `#FFFDF8` | Tarjetas / superficies elevadas |
| `mist` | `#F3ECDF` | Secciones alternas (arena) |
| `rule` | `#E6DCCB` | Bordes |
| `ink` / `ink-muted` | `#2B2620` / `#6B5F52` | Texto café oscuro / secundario |
| `charcoal` | `#2F2A24` | Footer, fondos oscuros |
| `paramo` / `-dark` / `-tint` | `#3E6B50` / `#2D5039` / `#E1EBDD` | Acento principal: botones, links, nav activa |
| `ocre` / `-dark` / `-tint` | `#C98A2E` / `#8F5C12` / `#F6E7C8` | Segundo acento: etiquetas, cifras, badges. Texto sobre fondo claro → `ocre-dark` |

Los tokens MD3 antiguos (`primary`, `surface-container-low`, `font-h1`…) siguen como **alias de transición** hacia esta paleta. Código nuevo usa solo los tokens de arriba.

### Tipografía
- `font-display` → Bricolage Grotesque 700, `tracking-tight` (títulos, cifras)
- `font-body` → Figtree (cuerpo 18px `text-lead`)
- Sin mayúsculas forzadas ni tracking ancho: etiquetas en tipo oración

### Patrones
- Hero: foto full-bleed + degradado cálido `from-[#2B2620]/75` + badge ocre + h1 blanco
- Tarjeta-foto: `rounded-3xl`, degradado inferior, título abajo a la izquierda, pill "Ver datos →" o badge "En desarrollo"
- Botones: pill `rounded-full`, primario `bg-paramo`
- Gráficas: `line-chart.js` (SVG sin dependencias; leyenda, etiquetas directas, tooltip, teclado, tabla). Datos en `<script type="application/json">` dentro de `[data-line-chart]`. Serie de colores validada: `#D9952B`, `#2E7346`, `#4A78D6`. Datos ficticios llevan badge "Datos ilustrativos"
- Imágenes temporales llevan `data-placeholder="true"`

### Espaciado (custom Tailwind)
- `px-margin` = 48px (desktop; en móvil `px-6`)
- `gap-gutter` = 24px
- `max-w-container-max` = 1280px

---

## Navbar (igual en todas las páginas)

```html
<nav class="bg-paper/90 backdrop-blur-md fixed top-0 left-0 right-0 h-[72px] border-b border-rule z-50">
```

- Logo `POLEKA KASUÉ` (Bricolage) + "Universidad EIA" debajo → enlace a `index.html`
- Links: Historia · Investigación · Datos · Publicaciones · Aliados (links en pill; activa: `bg-paramo-tint` + `aria-current="page"`)
- Derecha: botón pill verde "Centro de datos"
- Menú hamburguesa (SVG inline) bajo `lg`
- El `<body>` siempre lleva `pt-[72px]`

---

## Footer (igual en todas las páginas)

```html
<footer class="bg-charcoal text-[#D9CFC2] font-body">
```

- Columnas: Logo + descripción | Navegación | Recursos | Contacto
- Copyright: `© 2024 POLEKA KASUÉ. Universidad EIA.`

---

## Animaciones on-scroll

`scroll-animations.js` aplica clase `sa-hidden` (opacity 0, translateY 28px) a secciones, tarjetas, títulos e imágenes al cargar, y `sa-visible` cuando entran al viewport (threshold 12%). El navbar y footer están excluidos de las animaciones.

---

## Reglas de edición

1. **No modificar texto ni diseño** salvo pedido explícito del usuario.
2. El navbar y footer son idénticos en todas las páginas (incluida `datos-clima.html`) — si se edita uno, editar todos.
3. Los links del navbar ya están interconectados; mantenerlos al añadir páginas nuevas.
4. `scroll-animations.js` y `mobile-nav.js` están referenciados al final del `<body>` en todas las páginas.
5. Las imágenes actuales (lh3.googleusercontent.com) son placeholders; se reemplazarán por fotos del proyecto (OneDrive).
6. **Aliados** no tiene página propia aún — el link queda en `href="#"`.
