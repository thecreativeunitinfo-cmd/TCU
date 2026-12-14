# 02 — Brand & Visual System (December 2026)

Per `TCU Brand Guidelines.pdf` (`tokens.json`, `Brand rules.md`), the active TCU website and brand collateral share one unified **Light Brand Kit** pairing `#FFFFFF` / `#F4F7FB` paper surfaces and `#00112C` navy body ink with `#00112C` navy contrast sections.

---

## Core Colour Tokens

| Token | Hex | Role | Contrast / Rules |
| --- | --- | --- | --- |
| `navy` | `#00112C` | Logo ground, dark sections, display headlines, body text on white | Primary dark & ink (`#00112C` on `#FFFFFF`) |
| `white` | `#FFFFFF` | Page ground, surface cards, body text on dark navy | Primary light ground |
| `paper` | `#F4F7FB` | Subtle elevated light band/card background | Pairs with `#00112C` ink |
| `lime` | `#B0FB24` | Signature highlight, badges, CTAs on navy | **Navy / dark grounds only** — never text on white |
| `blue` | `#0466D1` | Labels, section numbers, interactive links on white | Accessible `5.5:1` on white |
| `magenta` | `#EE00AE` | Accents, bullets, dividers, offset shadows | Avoid for small body text on white |
| `muted` | `#555555` | Secondary text, notes, captions on white | `7.5:1` on white |

> **Retired Colour:** `#262626` charcoal is not a TCU brand colour and has been removed across the codebase.

## 6-Layer Logo Stack (Decorative Only)

Ordered top-to-bottom under the `"unit."` box (`Orange #F06522` → `Red #FF0101` → `Teal #7DCDCB` → `Yellow #EAD51B` → `Magenta #EE00AE` → `Purple #C600EE`). Reserved strictly for decorative stripes, scroll progress bar, and offset shadows — never for error states.

## Typography & Geometry

- **Display:** `Anton` (Weight `400`, uppercase headlines, big numbers, showpiece titles)
- **Sans:** `Montserrat` (Weights `400`–`800`, body copy `13–14px`, compact card titles, bold uppercase labels)
- **Surfaces & Controls:** `14px` card radius (`rounded-[14px]`), `1.5px` borders (`border-navy/15`), pill CTAs (`rounded-full`), and `.tcu-offset-blue` / `.tcu-offset-magenta` stepped shadows.
- **Logo Files:** `tcu-logo-dark.png` (from `tcu-logo-for-light-bg.png`, dark navy `"unit."` box on white) and `tcu-logo-light.png` (from `tcu-logo-for-dark-bg.png`, white mark on `#00112C` navy).
