# Asset Inventory

## 1. Extracted Reference Assets

| Asset | Source | Dimensions | Usage | Action in Reconstruction |
|---|---|---|---|---|
| `nt-monogram-seal.png` | Embedded base64 PNG in `invite-v5.html` (`asset-1.png`) | `512×512` | Golden `N ♡ T` floral monogram wax seal on the cover envelope | Copy to `src/assets/nt-monogram-seal.png`, optimize/display cleanly inside the circular wax seal without obscuring the monogram text. |

---

## 2. Fonts (Google Fonts)

- `Great Vibes` (400) — Script headings & couple names
- `Playfair Display` (400, 500, 600) — Editorial kickers, dates, venues, buttons
- `Cormorant Garamond` (400, 500, 600, italic) — Body copy & Quranic verses
- `Amiri` (400, 700) — Arabic Basmala calligraphy

---

## 3. Custom Vector & UI Assets (Replacing Reference Unicode/Emoji)

| Reference Glyph | Replacement | Component |
|---|---|---|
| `❀` (`180px` background watermark) | Custom 5-petal botanical SVG watermark | `AmbientBackdrop.tsx` |
| `✿` (card corner accents) | Custom delicate floral corner SVG | `StationeryFrame.tsx` |
| `✧ ❀ ✧` / `❀ ❧ ❀` (section dividers) | Custom hairline + botanical rosette SVG divider | `BotanicalDivider.tsx` |
| `📍` (emoji map pin) | `MapPin` from `lucide-react` | `BaraatPage.tsx`, `WalimaPage.tsx` |
| CSS `border-radius` petal pills | Subtle SVG rose-petal silhouettes | `AmbientPetals.tsx` |
| Flat CSS card gradient | Inline SVG `feTurbulence` fine cotton-paper grain | `StationeryFrame.tsx` |
