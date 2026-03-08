# Style System

Extracted from Figma: **Stack Admin Light Style 1**, adapted for dark navy theme.

## Typography

- **Font:** Nunito Sans (Google Fonts)
- **Weights used:** SemiBold 600, Bold 700
- **Labels/buttons:** `font-semibold` (600)
- **Badge text:** `font-bold` (700)

## Color Palette

### Brand
| Token | Value | Usage |
|---|---|---|
| `brand-500` | `#4379ee` | Primary buttons, links, focus borders |
| `brand-400` | `#4880ff` | Hover state |
| `brand-300` | `#5a8cff` | Focus rings |

### Semantic
| Token | Value | Figma source |
|---|---|---|
| `success-500` | `#00b69b` | Teal |
| `warning-500` | `#6226ef` | Purple |
| `danger-500` | `#ef3826` | Red |

### Surfaces (dark adaptation)
| Token | Value | Figma equivalent |
|---|---|---|
| `bg` | `#0b1220` | Page background |
| `surface-1` | `#101827` | Cards, modals |
| `surface-2` | `#141e30` | Hover states, secondary buttons |
| `surface-input` | `#141e30` | Input/select backgrounds (Figma `#f1f4f9`) |

### Text
| Token | Value | Usage |
|---|---|---|
| `fg` | `rgb(233 238 252)` | Primary text |
| `muted` | `fg / 72%` | Secondary text, hints |
| `placeholder` | `#a6a6a6` | Placeholder text |

### Borders
| Token | Value |
|---|---|
| `border-default` | `#d8d8d8` at 20% opacity |

## Border Radius

| Token | Value | Usage |
|---|---|---|
| `rounded-btn` | `8px` | Buttons |
| `rounded-input` | `8px` | Inputs, selects, date picker |
| `rounded-card` | `14px` | Cards, modals |
| `rounded-badge` | `4.5px` | Badges |
| `rounded-pill` | `999px` | Pill shapes |

## Shadows

| Token | Value |
|---|---|
| `shadow-card` | `0px 9px 40px rgba(0,0,0,0.35)` — darkened Figma pattern |
| `shadow-soft` | `0 8px 24px rgba(0,0,0,0.25)` |

## Card Utilities

```html
<div class="pl-card">...</div>           <!-- surface-1 + card radius + shadow -->
<div class="pl-card-elevated">...</div>  <!-- surface-2 + card radius + shadow -->
<div class="pl-card-bordered">...</div>  <!-- surface-1 + card radius + border -->
```

## Badge Variants

```html
<BaseBadge variant="primary">Active</BaseBadge>
<BaseBadge variant="success" dot>Online</BaseBadge>
<BaseBadge variant="warning" size="sm">Pending</BaseBadge>
<BaseBadge variant="danger">Error</BaseBadge>
<BaseBadge variant="neutral">Draft</BaseBadge>
```

Badge style: text color + 20% opacity same-color background. Figma spec: 12px Bold, 4.5px radius.

## Figma → Dark Theme Adaptation Notes

- Light surfaces (`#f1f4f9`, `#ffffff`) → dark equivalents (`surface-input`, `surface-1`)
- Light borders (`#d8d8d8`) → same value at 20% opacity for dark contrast
- Success green (`#00b69b`) kept as-is — works on dark
- Warning purple (`#6226ef`) replaces Figma amber — more distinct on dark backgrounds
- Card shadow opacity increased from 10% → 35% for dark theme visibility
