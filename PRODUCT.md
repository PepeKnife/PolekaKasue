# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two primary audiences served deliberately by design, not one primary and one secondary:

- **External researchers, collaborating institutions, and funding agencies** ("Soy Investigador") who need scientific credibility, data provenance, and access to publications/datasets.
- **General public and students** ("Quiero Aprender") learning about glaciology, climatology, and páramo ecosystems without technical background.

The hero's dual-CTA split (`Soy Investigador` / `Quiero Aprender`) is the intentional mechanism for this parity; no future work should collapse it toward a single audience.

## Product Purpose

Present POLEKA KASUÉ, the high-altitude observatory of Universidad EIA, and its research on glaciology, climatology, and páramo ecosystems in the Tropical Andes. Success means both audiences (researcher and public) find what they came for without either being deprioritized.

## Positioning

Twenty-plus years of uninterrupted climatic and photographic observation, continuous since 2004–2005 (sensor network since 2008, photo archive since 2005). This unbroken continuity — not sheer data volume or gradient coverage alone — is rare in the Andean region and is the site's core differentiating claim. Every surface should be able to reinforce "20+ años ininterrumpidos," not just cite figures.

## Operating Context

Static multi-page site (`index.html`, `historia.html`, `investigacion.html`, `datos.html`, `publicaciones.html`), no build tooling, Tailwind CDN. Institutional context: Universidad EIA, Sede Palmas, Envigado, Antioquia. Real named researchers and roles: Enrique Ángel and María Elena Gutiérrez (current direction), Dr. Daniel Ruiz (IPCC). Originated from the INAP (Proyecto Piloto Nacional de Adaptación al Cambio Climático) project at PNN Los Nevados.

## Capabilities and Constraints

The "Repositorio de Datos" links, the "Descarga de datos mensuales" button (`datos.html`), and the search/filter/sort/pagination controls on `publicaciones.html` are **not wired to any backend today** — they are static markup. A real data repository exists in a separate system outside this site (exact system undecided/unconfirmed — e.g. institutional server or shared drive) but is not yet linked from here. Wiring that real external repository is the actual integration task; do not simulate functionality that doesn't exist (e.g. "live" pulsing sensor markers on a static map) without disclosing it as illustrative/in-development, as already done in the current build.

## Brand Commitments

Name "POLEKA KASUÉ", Universidad EIA institutional affiliation. Visual system ("High-Altitude Sentinel", MD3-derived palette, Space Grotesk + Newsreader type pairing) is locked per project convention — see DESIGN.md / CLAUDE.md; do not modify without explicit request.

## Evidence on Hand

Real, verified figures already used across the site: 20+ años de historia, 28 sensores HOBO, 80 parcelas de vegetación, 560 especies catalogadas, +7,000 fotografías (archivo desde 2005), 12 años de datos climáticos continuos (desde 2008), 8 artículos + 30 ponencias + tesis/capítulos de libro. No testimonials, pricing, benchmarks, or case studies exist or should be fabricated. Publication/dataset counts must stay internally consistent (a prior mismatch between a facet-count sum and a displayed total was corrected — treat the itemized facet counts as source of truth going forward).

## Product Principles

1. **Dual-audience parity**: never let researcher-facing rigor crowd out public accessibility, or the reverse.
2. **Historical continuity is the headline claim**: reinforce "20+ years uninterrupted," not just data volume, wherever the story is told.
3. **Never simulate functionality that doesn't exist**: illustrative/placeholder states (map, filters, downloads, sensor status) must disclose themselves as such until real backend integration lands.
4. **Preserve documented facts as ground truth**: dates, named individuals, and figures already on the site are evidence; don't invent new ones to fill gaps.
