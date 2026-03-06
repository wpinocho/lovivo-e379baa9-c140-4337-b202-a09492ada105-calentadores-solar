# AquaSol — Tienda de Calentadores de Agua

(This file is automatically updated by Lovivo AI to maintain context across sessions)

## Current State

**Brand:** AquaSol — Calentadores de Agua
**Colors:** Navy blue primary (hsl 215 72% 20%) + Solar orange accent (hsl 32 98% 52%)
**Font:** Space Grotesk (headings + body)
**Layout:** Full-width layout (hero full-bleed)

## Store Overview

Tienda premium de calentadores de agua para el mercado mexicano.
Categorías: Solar | Eléctrico | Gas | Híbrido | Paso

## Products Created (18 products)

### Solar (5)
- Rheem Solar Premium 150L — $8,999
- Bosch Solar Collector 200L — $12,499
- A.O. Smith Solar Eco 120L — $6,799
- Hissuma Solar Basic 100L — $4,599
- Calorex Solar Pro 250L — $15,999

### Eléctrico (5)
- Rheem Electric ProSeries 80L — $3,299
- Bosch Tronic 3000T 120L — $4,799
- Bradford White ComfortPlus 100L — $4,199
- A.O. Smith ProLine 80L — $2,999
- Rheem Tankless RTEX-24 Eléctrico — $5,999

### Gas (3)
- Rheem Gas ProFlex 200L — $11,999
- Bosch Gas Aqua 150L — $7,499
- A.O. Smith GCR 100L Gas — $6,299

### Paso/Instantáneo (3)
- Rinnai RL75i Continuo 26L/min — $9,499
- Noritz NRC98 Tankless 30L/min — $8,799
- Bosch Therm 6000S 20L/min — $4,999

### Híbrido (2)
- Rheem ProTerra HP 200L Híbrido — $18,999
- A.O. Smith Voltex Hybrid 200L — $21,499

## Collections Created (4)
- Calentadores Solares (5 products)
- Calentadores Eléctricos (5 products)
- Calentadores de Gas (6 products)
- Calentadores Híbridos (2 products)

## Tag System (for filtering)
- Type tags: `solar`, `electrico`, `gas`, `hibrido`, `paso`
- Brand tags: `rheem`, `bosch`, `ao-smith`, `rinnai`, `noritz`, `bradford-white`, `hissuma`, `calorex`
- Capacity tags: `80l`, `100l`, `120l`, `150l`, `200l`, `250l`
- Feature tags: `instantaneo`, `wifi`, `bomba-calor`, `eficiencia-a`, etc.

## Files Modified/Created

### Design System
- `src/index.css` — AquaSol design tokens (navy + orange)
- `tailwind.config.ts` — Custom animations (fade-in, slide-in-left, scale-in, float, shimmer)

### Components
- `src/components/BrandLogoLeft.tsx` — AquaSol SVG logo + wordmark
- `src/components/HeroSection.tsx` — NEW: Full-bleed hero with /hero.jpg
- `src/components/BrandShowcase.tsx` — NEW: Brand logos strip
- `src/components/ProductFilters.tsx` — NEW: Filter sidebar with brand/capacity/price
- `src/components/CollectionCard.tsx` — Redesigned collection card

### Templates
- `src/templates/PageTemplate.tsx` — Removed py-6 for full-width layout
- `src/templates/EcommerceTemplate.tsx` — Dark navy header with search + 2-row nav

### Pages
- `src/pages/ui/IndexUI.tsx` — Complete redesign with filters, sort, hero, brand showcase
- `src/components/ui/ProductCardUI.tsx` — Enhanced with brand/type/capacity badges

### Assets
- `/hero.jpg` — Hero rooftop solar installation (flux.pro)
- `/products/solar-heater.webp` — Solar product image
- `/products/electric-heater.webp` — Electric product image
- `/products/gas-heater.webp` — Gas product image
- `/products/tankless-heater.webp` — Tankless product image
- `/products/hybrid-heater.webp` — Hybrid product image

## User Preferences
- Quiere 500+ SKUs (actualmente 18, base establecida)
- Diseño limpio y premium
- UX estandar de ecommerce (como Home Depot, Amazon)
- Filtros avanzados de búsqueda
- Generación de marca "AquaSol"

## Planned for Future Sessions

### Next Priority
1. **Más productos** — Agregar 30-50 productos más con variantes (capacidad, color, modelo)
2. **Página de producto** — Mejorar el diseño de ProductPageUI con especificaciones técnicas, tabs de info, galería
3. **Página de resultados por tipo** — Dedicated landing pages for each heater type
4. **Blog de contenido** — Artículos sobre ahorro energético, instalación, comparativas

### Medium Priority
5. **Comparador de productos** — Feature para comparar 2-3 calentadores side-by-side
6. **Calculadora de ahorro** — "¿Cuánto ahorras con un calentador solar?"
7. **Sección de instalación** — Guía de instalación, técnicos certificados
8. **Reviews/calificaciones** — Sistema de reseñas de clientes
9. **Filtro por litros/personas** — "¿Para cuántas personas?"

### Later
10. **Mobile app experience** — Bottom nav on mobile
11. **Wishlist/favoritos** — Guardar productos
12. **Cotizaciones** — Sistema de cotización para proyectos grandes

## Known Issues
- Product images: all same image per type (need individual product photos)
- Hero image: generated, may need refinement
- FilterState sticky pills removed (header height conflicts)