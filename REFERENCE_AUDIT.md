# Reference Audit — Nayab & Tasneem Wedding Invitation

**Reference URL:** `https://nayab-tasneem.lovable.app/open` (embeds `/invite-v5.html` in a full-viewport `<iframe>`)  
**Inspected Viewports:** `1440×900`, `1280×800`, `768×1024`, `390×844`, `375×812`  
**Console Errors on Reference:** `0`  
**Horizontal Overflow:** None (`scrollWidth === innerWidth` across all tested viewports)

---

## 1. Original Experience Overview

The reference website is a **7-screen digital wedding invitation** styled as a blush-pink and antique-gold keepsake stationery card centered on a soft radial-gradient backdrop:

1. **Cover (`#cover`)**: Framed card containing a blush-pink envelope with a triangular top flap, a circular golden `N ♡ T` floral monogram seal, and a `"TAP TO OPEN"` overlay button. Clicking/tapping opens the flap (3D `rotateX(180deg)`), slides the inner preview card (`WEDDING INVITATION / Nayab & Tasneem / With love and blessings`) upward, and after `2.8s` triggers a full-screen blush transition into the Welcome screen.
2. **Welcome (`#welcome`)**: `"BISMILLAHIR RAHMANIR RAHEEM"`, couple & family details (`Nayab Kamil s/o Abul Kalam`, `2, Pemantle Street, Kolkata 700016` with `Tasneem Bint Saulat D/o Saulat Hossain`, `Palm Avenue, Kolkata 700019`), Surah Ar-Rum (30:21), and `"Continue to Nikah"` CTA.
3. **Nikah Ceremony (`#nikah`)**: Surah Al-Furqan (25:74), an interactive **HTML5 `<canvas>` gold scratch-off box** (`"Scratch gently to reveal the date"`) concealing `"18 December 2026"`, timing (`Friday · Baad Namaz-e-Asar`), a live **Nikah countdown timer** revealed upon scratching >48% of the foil, and `"Turn the page · Baraat"`.
4. **Baraat (`#baraat`)**: Surah An-Nahl (16:72), `Sunday / 20 December 2026`, `9:00 PM`, Venue `Sardar Banquet`, `8E, East Topsia Road, Mirania Gardens, Topsia, Kolkata – 700046`, Google Maps `"Get directions"` link, and `Back` / `"Turn the page · Walima"` buttons.
5. **Dawat-e-Walima (`#walima`)**: Surah Al-Baqarah (2:187), `Tuesday / 22 December 2026`, `9:00 PM`, Venue `P. C. Chandra Garden (Tulip Banquet)`, `144, Arupota, Eastern Metropolitan Bypass, Opp. Science City, Kolkata – 700105`, Google Maps `"Get directions"` link, `"With warm regards and duas, All Relatives & Friends"`, and `Back` / `"A note for you"` buttons.
6. **Final Welcome / Note (`#final-welcome`)**: Arabic Basmala (`بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ`), `"With open hearts / Nayab & Tasneem"`, closing dua, and `Back` / `"End invitation"` buttons.
7. **End Card (`#end-card`)**: Arabic Basmala, `"Until we meet / Nayab & Tasneem"`, farewell blessing, and `"THE END"` footer.

---

## 2. Visual & Interaction Weaknesses Identified

| Area | Weakness in Original | Reconstruction Improvement Plan |
|---|---|---|
| **Decorative Icons & Motifs** | Uses raw Unicode characters (`❀`, `✿`, `✧`, `❧`) and emoji (`📍`) for corner florals, dividers, background watermarks, and map pin. Renders inconsistently across OS/browsers. | Replace all Unicode/emoji ornaments with bespoke, crisp inline SVG botanical florals, filigree dividers, and Lucide `MapPin` icon. |
| **Envelope SealUX** | `"TAP TO OPEN"` is an opaque `82px` circle slapped directly over the center of the `116px` `N ♡ T` monogram image, hiding the calligraphy. | Display the `N ♡ T` golden floral monogram cleanly; place a refined interactive `"Tap to open"` cue below the envelope (plus clickable seal with subtle pulse ring) so the monogram shines. |
| **Page Transitions** | Full-screen `position: fixed` overlay with a giant `100px` `❀` abruptly swaps `display: none` sections underneath; identical forward/backward behavior; no real paper perspective. | Engineer a **direction-aware 3D perspective page-turn** on the stationery card itself (paper fold, spine shadow, subtle perspective tilt, and staggered content reveals). |
| **Paper Texture & Depth** | Flat CSS `linear-gradient` card surface with harsh drop shadow (`0 22px 65px`). | Add fine SVG cotton-paper grain, subtle inner vignette, double-hairline gold frame with corner botanicals, and multi-layered realistic elevation shadows. |
| **Scratch-Off Accessibility** | Canvas requires dragging >48% with no keyboard/screen-reader alternative; flat gradient with `13px Georgia` text. | Upgrade foil shader/texture with metallic sheen, smooth pointer + touch erasing, and an accessible `"Tap to reveal"` keyboard/click fallback. |
| **Progress Numbering Bug** | Nikah shows `01 / 03`, Baraat shows `02 / 03`, Walima shows `03 / 04`, Final Welcome shows `04 / 04`. Total jumps from `03` to `04` mid-flow. | Standardize consistent chapter progress (`01 / 05` through `05 / 05` or `01 / 04` through `04 / 04` for event/note chapters) and add subtle step dots/indicator. |
| **Mobile Height & Clipping** | `html, body { overflow: hidden; height: 100% }` with `max-height: 100%` compresses spacing aggressively on `375×812` and risks clipping when the countdown appears. | Use responsive `min-h-dvh` centering with generous breathing room and safe internal scrolling fallback on ultra-short viewports. |
| **Reduced Motion** | Only transition overlays check `prefers-reduced-motion`; petal rain and card fades still animate. | Respect `prefers-reduced-motion: reduce` globally across Framer Motion (`MotionConfig`), ambient petals, and page turns. |
