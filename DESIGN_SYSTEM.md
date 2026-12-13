# Design System Specification

This design system preserves the blush-ivory, wine-burgundy, and antique-gold editorial identity of the reference invitation while elevating typography, spacing, surface depth, and motion choreography.

---

## 1. Colour Palette

| Token | Hex / Value | Usage |
|---|---|---|
| `--color-wine` | `#762B3C` | Primary display headings, couple names, event titles, primary CTA fill |
| `--color-wine-deep` | `#5E2030` | Primary CTA hover/gradient end, deep emphasis |
| `--color-wine-soft` | `#9C5260` | Subtitles, timings, secondary accents |
| `--color-ink` | `#512C35` | Primary body copy |
| `--color-ink-muted` | `#7A4650` | Quranic verses, secondary copy |
| `--color-gold` | `#B89A61` | Hairline borders, dividers, kickers, verse references, ornament accents |
| `--color-gold-light` | `#D8C398` | Foil highlights, inner frame double-line |
| `--color-gold-deep` | `#9A7740` | Countdown numbers, high-contrast gold text |
| `--color-ivory` | `#FFFAF4` | Stationery card base, button text on wine |
| `--color-blush-bg` | `#FAF0EE` | Card gradient end |
| `--color-pink-ambient` | `#EAD5D8` | Outer viewport radial backdrop |
| `--color-rose-border` | `#C99DA3` | Envelope/seal subtle borders |

---

## 2. Typography System

Loaded via Google Fonts:
- **Editorial Script (`--font-script`)**: `'Great Vibes', cursive` (400) — Couple names (`Nayab & Tasneem`), section scripts (`With joyful hearts`, `With open hearts`, `Until we meet`), event titles (`Nikah Ceremony`, `Baraat`, `Dawat-e-Walima`).
- **Display Serif (`--font-display`)**: `'Playfair Display', serif` (400, 500, 600) — Uppercase tracked kickers (`0.18em–0.24em`), dates, venue names, button labels, progress indicator.
- **Body Serif (`--font-body`)**: `'Cormorant Garamond', serif` (400, 500, 600, italic) — Invitation prose, parent/address details, Quranic verses (italic), timings, closing notes.
- **Arabic Calligraphy (`--font-arabic`)**: `'Amiri', serif` (400, 700) — `بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ` (`dir="rtl"`).

### Type Scale (Fluid `clamp()` for 375px → 1440px)
- **Couple Names / Hero Script**: `clamp(2.35rem, 7vw, 3.6rem)`, `line-height: 1.08`
- **Event Title Script**: `clamp(2.25rem, 6.5vw, 3.2rem)`, `line-height: 1.08`
- **Kicker**: `clamp(0.625rem, 1.5vw, 0.72rem)`, `letter-spacing: 0.22em`, uppercase
- **Body Copy**: `clamp(1.05rem, 2.5vw, 1.22rem)`, `line-height: 1.45`
- **Verse**: `clamp(0.875rem, 2.2vw, 1rem)`, italic, `line-height: 1.45`
- **Event Date**: `clamp(1.25rem, 3.5vw, 1.55rem)`, `line-height: 1.3`
- **Venue Name**: `clamp(1.125rem, 3vw, 1.35rem)`, weight `600`
- **Address / Small**: `clamp(0.875rem, 2.2vw, 0.98rem)`, `line-height: 1.4`

---

## 3. Spacing, Card Frame & Borders

- **Stage Container**: Max card width `510px`, centered in `100dvh` with `16px` horizontal padding on mobile (`375px–430px`) and `24px` on tablet/desktop.
- **Stationery Frame**:
  - Outer border: `1px solid rgba(184, 154, 97, 0.7)`
  - Inner double hairline: `inset 10px` (mobile) / `inset 12px` (desktop), `1px solid rgba(184, 154, 97, 0.38)`
  - Subtle `4px` border radius (crisp cardstock edge, not bubbly)
  - Fine cotton-paper SVG noise overlay at `0.03` opacity
  - Multi-layered elevation shadow: `0 24px 60px -15px rgba(90, 41, 53, 0.16), 0 4px 16px -4px rgba(90, 41, 53, 0.08)`
- **Spacing Scale**: `4px`, `8px`, `12px`, `16px`, `20px`, `24px`, `32px`

---

## 4. Animation Tokens

- **Primary Easing (`--ease-editorial`)**: `cubic-bezier(0.22, 1, 0.36, 1)` (smooth deceleration)
- **Page Turn Easing (`--ease-paper`)**: `cubic-bezier(0.65, 0, 0.35, 1)` (natural physical cardstock turn)
- **Envelope Flap**: `950ms` `cubic-bezier(0.25, 0.8, 0.25, 1)` + inner card rise `900ms` delayed `250ms`
- **Page Turn Duration**: `750ms` 3D perspective turn with directional `rotateY` (`±16deg` to `±90deg` exit / enter) + spine shadow + `250ms` staggered inner content reveal
- **Reduced Motion**: All 3D transforms and ambient petals collapse to instant/gentle opacity crossfades under `prefers-reduced-motion: reduce`.
