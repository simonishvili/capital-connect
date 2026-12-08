# Capital Connect — Product Designer & Deployment Handover

**Domain:** `capitalconnect.ge`  
**Edition:** v2.0 — Official Brand Palette & Rhythmic Band Format  
**Contact Email:** `capitalconnect.ge@gmail.com`

---

## 1. Quick Start for the Product Designer

1. **Preview Locally (Zero Setup):** Unzip this package and open `index.html` directly in Chrome, Edge, or Safari (or run `node serve.js` to preview on `http://127.0.0.1:4173`).
2. **Import Design Tokens into Figma:** Import `design-system/tokens.json` using **Tokens Studio for Figma** (or Figma Variables import) to pull in all colors, font families, and type scales automatically.
3. **Brand Assets & Local Fonts:** All official logos, vector marks, aurora artworks, favicons, OG image, and locally hosted `.woff2` variable fonts (`Manrope` & `Inter`) are inside `assets/`.

---

## 2. File Inventory

| Path | Purpose |
| --- | --- |
| `index.html` | Semantic single-page HTML5 markup covering all 5 sections + accessible Privacy Notice modal |
| `css/tokens.css` | Locally hosted `@font-face` rules + CSS custom properties (brand palette, fluid typography, spacing, shadows) |
| `css/styles.css` | Section band styles, Hero 3D globe frame, Vision cards, Periwinkle CTA band, Global Horizon band, responsive rules |
| `js/main.js` | Sticky header, scroll reveal, interactive SVG ecosystem highlighting, Hero 3D dotted globe canvas, Global Vision planetary horizon canvas, one-click email copy, modal controls |
| `design-system/tokens.json` | W3C Design Tokens file ready for Figma import |
| `assets/brand/` | `logo-dark.png`, `logo-white.png`, `logo-mark-white.svg`, `logo-mark-navy.svg`, `aurora-hero-bg.png`, `aurora-closing-bg.png`, `favicon.svg`, `favicon.png`, `apple-touch-icon.png`, `og-image.png` |
| `assets/fonts/` | Locally hosted variable WOFF2 fonts (`manrope-latin-wght-normal.woff2`, `inter-latin-wght-normal.woff2`) |

---

## 3. Official Brand Color System & Section Rhythm

| Band | Surface | Primary Ink / Accent |
| --- | --- | --- |
| **01. Header** | `#FFFFFF` (translucent frosted) | `logo-dark.png`, `#DDF5F0` badge, `#108E79` CTA |
| **02. Hero** | `#FFFFFF` + `aurora-hero-bg.png` | `#001D3D` headline, `#108E79 → #1EC2A6` accent, `#001D3D` framed 3D Globe + 7-node ecosystem |
| **03. Vision** | `#001D3D` (Deep Institutional Navy) | `#FFFFFF` headings, `#0A2B52` cards, `#1EC2A6` icons, `#C0C2F2` step numbers |
| **04. Join Our Journey** | `#C0C2F2` (Signature Soft Periwinkle) | Floating `#FFFFFF` card, `#001D3D` heading, `#108E79` CTA, copyable `capitalconnect.ge@gmail.com` |
| **05. Global Vision** | `#001D3D` + `aurora-closing-bg.png` | Planetary horizon canvas + `#FFFFFF` / `#C0C2F2 → #1EC2A6` statement |
| **06. Footer** | `#041122` (Dark Institutional Base) | `logo-white.png`, `capitalconnect.ge@gmail.com`, `© 2026 Capital Connect.`, `Privacy Notice` |

---

## 4. Typography (100% Locally Hosted)

- **Display / Headlines:** `Manrope` (variable weights 200–800, local `.woff2`)
- **UI / Body / Labels:** `Inter` (variable weights 100–900, local `.woff2`)

---

## 5. Pre-Deployment Notes for Developer

1. **Static Deployment:** Upload the contents of `capital-connect-deploy.zip` directly to the web root (`public_html`, Nginx/Apache, Cloudflare Pages, Netlify, or Vercel) — no build step, backend, or database required.
2. **Future Email Upgrade:** Currently configured to `capitalconnect.ge@gmail.com`. When your domain mailbox (e.g., `hello@capitalconnect.ge`) is active, replace `capitalconnect.ge@gmail.com` in `index.html` and `js/main.js`.
3. **Optional SVG Lockup Swap:** Once a finalized SVG full wordmark lockup is exported from Figma, swap `logo-dark.png` and `logo-white.png` cleanly without changing layout CSS.
