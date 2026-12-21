# Design system

## Colors (60-30-10 palette)

| Role | Hex | Tailwind token |
| --- | --- | --- |
| Primary background (60%) | `#0B0F0D` | `bg-bg` |
| Secondary background / cards (30%) | `#18231C` | `bg-surface` |
| Primary accent, light mint green (10%) | `#B7F7C1` | `text-accent`, `bg-accent` |
| Secondary accent | `#78D995` | `text-accent-2`, `bg-accent-2` |
| Primary text | `#F1F5F2` | `text-fg` |
| Secondary text | `#A8B5AB` | `text-fg-muted` |
| Borders / dividers | `#344238` | `border-border` |

## Fonts

| Use | Family | Weights | Tailwind token |
| --- | --- | --- | --- |
| Headings | Space Grotesk | 500, 600, 700 | `font-heading` |
| Body text | Inter | 400, 500, 600 | `font-body` |

Fonts are self-hosted through `@fontsource` packages, so no Google Fonts request is needed.

## Where the styles live

```
src/
├── index.css            # Only imports, nothing else
└── css/
    ├── fonts.css        # Font weights loaded from @fontsource
    ├── theme.css        # Color and font tokens (Tailwind @theme)
    ├── base.css         # Global element styles (body, headings, scrolling)
    └── animations.css   # Keyframes and animation tokens (cursor blink)
```

## Layout

Sections use a 12-column grid: the `Container` component sets the page width and padding, and the `Grid` component sets up `grid-cols-12`.
