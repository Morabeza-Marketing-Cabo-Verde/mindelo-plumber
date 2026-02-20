export default {
  "content": [
    "./project/src/templates/**/*.jsx",
    "./project/src/components/**/*.jsx",
    "./tests/fixtures/**/*.html"
  ],
  "safelist": [
    // Color utilities
    {
      pattern: /^bg-(primary|secondary|accent|foreground|background|surface|card|muted|success|warning|error|info)(-foreground|-hover|-background|-secondary|-tertiary|-muted|-subtle|-variant|-hover|-active)?$/,
      variants: ["hover", "focus", "active"]
    },
    {
      pattern: /^text-(primary|secondary|accent|foreground|background|surface|card|muted|success|warning|error|info)(-foreground|-hover|-background|-secondary|-tertiary|-muted|-subtle|-variant|-hover|-active)?$/,
      variants: ["hover", "focus", "active"]
    },
    {
      pattern: /^border-(primary|secondary|accent|foreground|background|surface|card|muted|border|success|warning|error|info)(-foreground|-hover|-background|-secondary|-tertiary|-muted|-subtle|-variant|-light|-focus)?$/,
      variants: ["hover", "focus", "active"]
    },
    // Font utilities
    {
      pattern: /^font-(heading|body|ui|mono)$/
    },
    // Radius utilities
    {
      pattern: /^rounded-(sm|md|lg|xl|2xl|3xl|full)$/
    },
    // Spacing utilities
    {
      pattern: /^(p|m|py|px|pt|pb|pl|pr|my|mx|mt|mb|ml|mr)-(xs|sm|md|lg|xl)$/
    },
    // Shadow utilities
    {
      pattern: /^shadow-(sm|md|lg|xl|inner|none)$/
    },
    // Effect utilities
    {
      pattern: /^(hover-lift|hover-scale|hover-glow)$/,
      variants: ["hover"]
    },
    {
      pattern: /^(animate-pulse-slow|animate-blink|animate-fade-in)$/
    },
    {
      pattern: /^(perspective|rotate-x|rotate-y)$/
    }
  ],
  "theme": {
    "extend": {
      "colors": {
        "background": "rgb(var(--color-background) / <alpha-value>)",
        "background-secondary": "rgb(var(--color-background-secondary) / <alpha-value>)",
        "background-tertiary": "rgb(var(--color-background-tertiary) / <alpha-value>)",
        "foreground": "rgb(var(--color-foreground) / <alpha-value>)",
        "foreground-muted": "rgb(var(--color-foreground-muted) / <alpha-value>)",
        "foreground-subtle": "rgb(var(--color-foreground-subtle) / <alpha-value>)",
        "primary": "rgb(var(--color-primary) / <alpha-value>)",
        "primary-foreground": "rgb(var(--color-primary-foreground) / <alpha-value>)",
        "primary-hover": "rgb(var(--color-primary-hover) / <alpha-value>)",
        "primary-active": "rgb(var(--color-primary-active) / <alpha-value>)",
        "secondary": "rgb(var(--color-secondary) / <alpha-value>)",
        "secondary-foreground": "rgb(var(--color-secondary-foreground) / <alpha-value>)",
        "secondary-hover": "rgb(var(--color-secondary-hover) / <alpha-value>)",
        "accent": "rgb(var(--color-accent) / <alpha-value>)",
        "accent-hover": "rgb(var(--color-accent-hover) / <alpha-value>)",
        "border": "rgb(var(--color-border) / <alpha-value>)",
        "border-light": "rgb(var(--color-border-light) / <alpha-value>)",
        "border-focus": "rgb(var(--color-border-focus) / <alpha-value>)",
        "surface": "rgb(var(--color-surface) / <alpha-value>)",
        "surface-hover": "rgb(var(--color-surface-hover) / <alpha-value>)",
        "surface-muted": "rgb(var(--color-surface-muted) / <alpha-value>)",
        "surface-variant": "rgb(var(--color-surface-variant) / <alpha-value>)",
        "card": "rgb(var(--color-card) / <alpha-value>)",
        "card-foreground": "rgb(var(--color-card-foreground) / <alpha-value>)",
        "muted": "rgb(var(--color-muted) / <alpha-value>)",
        "muted-foreground": "rgb(var(--color-muted-foreground) / <alpha-value>)",
        "success": "rgb(var(--color-success) / <alpha-value>)",
        "success-background": "rgb(var(--color-success-background) / <alpha-value>)",
        "warning": "rgb(var(--color-warning) / <alpha-value>)",
        "warning-background": "rgb(var(--color-warning-background) / <alpha-value>)",
        "error": "rgb(var(--color-error) / <alpha-value>)",
        "error-background": "rgb(var(--color-error-background) / <alpha-value>)",
        "info": "rgb(var(--color-info) / <alpha-value>)",
        "info-background": "rgb(var(--color-info-background) / <alpha-value>)",
        "ring": "rgb(var(--color-ring) / <alpha-value>)",
        "secondary-active": "rgb(var(--color-secondary-active) / <alpha-value>)",
        "card-hover": "rgb(var(--color-card-hover) / <alpha-value>)"
      },
      "fontFamily": {
        "heading": "var(--font-heading)",
        "body": "var(--font-body)",
        "ui": "var(--font-ui)",
        "mono": "var(--font-mono)"
      },
      "borderRadius": {
        "sm": "var(--radius-sm)",
        "md": "var(--radius-md)",
        "lg": "var(--radius-lg)",
        "xl": "var(--radius-xl)",
        "2xl": "var(--radius-2xl)",
        "3xl": "var(--radius-3xl)",
        "full": "var(--radius-full)"
      },
      "spacing": {
        "xs": "var(--space-xs)",
        "sm": "var(--space-sm)",
        "md": "var(--space-md)",
        "lg": "var(--space-lg)",
        "xl": "var(--space-xl)"
      },
      "boxShadow": {
        "sm": "var(--shadow-sm)",
        "md": "var(--shadow-md)",
        "lg": "var(--shadow-lg)",
        "xl": "var(--shadow-xl)",
        "inner": "var(--shadow-inner)",
        "none": "var(--shadow-none)"
      },
      "animation": {
        "pulse-slow": "pulse-slow 3s ease-in-out infinite",
        "blink": "blink 1s ease-in-out infinite",
        "fade-in": "fade-in 0.3s ease-out"
      }
    }
  }
}
