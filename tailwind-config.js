// Sistema de diseño POLEKA KASUÉ — fuente única para las páginas.
// Cargar justo después del CDN de Tailwind.
//
// Principio: base cálida (crema + café oscuro), el color fuerte lo ponen las fotos.
// `paramo` (verde) = acento principal: links, botones. `ocre` (frailejón) = segundo
// acento para destacar cifras y etiquetas; para texto usar `ocre-dark` (contraste).

const PK = {
  ink: "#2B2620",
  inkMuted: "#6B5F52",
  charcoal: "#2F2A24",
  paper: "#FBF7EF",
  card: "#FFFDF8",
  mist: "#F3ECDF",
  rule: "#E6DCCB",
  paramo: "#3E6B50",
  paramoDark: "#2D5039",
  paramoTint: "#E1EBDD",
  ocre: "#C98A2E",
  ocreDark: "#8F5C12",
  ocreTint: "#F6E7C8",
};

tailwind.config = {
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: PK.ink, muted: PK.inkMuted },
        charcoal: PK.charcoal,
        paper: PK.paper,
        card: PK.card,
        mist: PK.mist,
        rule: PK.rule,
        paramo: { DEFAULT: PK.paramo, dark: PK.paramoDark, tint: PK.paramoTint },
        ocre: { DEFAULT: PK.ocre, dark: PK.ocreDark, tint: PK.ocreTint },

        // --- Alias de transición (tokens MD3 del diseño anterior) ---
        // Apuntan a la paleta nueva para que las páginas aún no reescritas
        // hereden el estilo. Eliminar cuando ninguna página los use.
        "primary": PK.ink,
        "on-primary": "#ffffff",
        "primary-container": PK.paramoDark,
        "on-primary-container": "#D5E3D0",
        "primary-fixed": PK.paramoTint,
        "primary-fixed-dim": "#C5D8CB",
        "on-primary-fixed": PK.ink,
        "on-primary-fixed-variant": PK.paramoDark,
        "inverse-primary": "#C5D8CB",
        "secondary": PK.paramo,
        "on-secondary": "#ffffff",
        "secondary-container": PK.paramoTint,
        "on-secondary-container": PK.paramoDark,
        "secondary-fixed": PK.paramoTint,
        "secondary-fixed-dim": "#C5D8CB",
        "on-secondary-fixed": PK.ink,
        "on-secondary-fixed-variant": PK.paramoDark,
        "tertiary": PK.charcoal,
        "on-tertiary": "#ffffff",
        "tertiary-container": "#3A332B",
        "on-tertiary-container": "#CDBFAE",
        "tertiary-fixed": PK.mist,
        "tertiary-fixed-dim": "#E3D7C3",
        "on-tertiary-fixed": PK.ink,
        "on-tertiary-fixed-variant": PK.inkMuted,
        "background": PK.paper,
        "on-background": PK.ink,
        "surface": PK.paper,
        "surface-bright": PK.paper,
        "surface-dim": "#DDD2C0",
        "surface-tint": PK.paramo,
        "surface-variant": "#EADFCD",
        "surface-container-lowest": PK.card,
        "surface-container-low": PK.mist,
        "surface-container": "#EFE6D6",
        "surface-container-high": "#EADFCD",
        "surface-container-highest": "#E3D7C3",
        "on-surface": PK.ink,
        "on-surface-variant": PK.inkMuted,
        "inverse-surface": PK.charcoal,
        "inverse-on-surface": PK.mist,
        "outline": "#8C7F70",
        "outline-variant": PK.rule,
        "error": "#ba1a1a",
        "on-error": "#ffffff",
        "error-container": "#ffdad6",
        "on-error-container": "#93000a",
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        lg: "0.5rem",
        xl: "0.75rem",
        full: "9999px",
      },
      spacing: {
        margin: "48px",
        unit: "4px",
        gutter: "24px",
        "container-max": "1280px",
      },
      fontFamily: {
        display: ["Bricolage Grotesque", "Figtree", "sans-serif"],
        body: ["Figtree", "Helvetica Neue", "Arial", "sans-serif"],

        // Alias de transición
        "h1": ["Bricolage Grotesque", "sans-serif"],
        "h2": ["Bricolage Grotesque", "sans-serif"],
        "data-display": ["Bricolage Grotesque", "sans-serif"],
        "technical-label": ["Figtree", "sans-serif"],
        "narrative-body": ["Figtree", "sans-serif"],
        "narrative-italic": ["Figtree", "sans-serif"],
        "caption": ["Figtree", "sans-serif"],
      },
      fontSize: {
        lead: ["18px", { lineHeight: "1.75" }],

        // Alias de transición
        "h1": ["clamp(40px, 6vw, 64px)", { lineHeight: "1.05", letterSpacing: "-0.02em", fontWeight: "700" }],
        "h2": ["clamp(30px, 4vw, 40px)", { lineHeight: "1.15", letterSpacing: "-0.015em", fontWeight: "700" }],
        "data-display": ["44px", { lineHeight: "1", letterSpacing: "-0.02em", fontWeight: "700" }],
        "technical-label": ["15px", { lineHeight: "1.4", letterSpacing: "0", fontWeight: "600" }],
        "narrative-body": ["18px", { lineHeight: "1.75", fontWeight: "400" }],
        "narrative-italic": ["18px", { lineHeight: "1.75", fontWeight: "400" }],
        "caption": ["15px", { lineHeight: "1.6", fontWeight: "400" }],
      },
    },
  },
};
