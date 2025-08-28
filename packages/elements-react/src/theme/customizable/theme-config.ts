// Copyright © 2025 Ory Corp
// SPDX-License-Identifier: Apache-2.0

import { DesignTokens, defaultDesignTokens } from "./design-tokens"
import { ThemeConfig } from "./theme-provider"

/**
 * Theme configuration utilities and presets
 */

/**
 * Create a custom theme configuration
 */
export function createTheme(config: Partial<ThemeConfig>): ThemeConfig {
  const baseConfig = {
    tokens: defaultDesignTokens,
    darkMode: false,
    name: "custom",
    ...config
  }
  
  return {
    ...baseConfig,
    tokens: config.tokens ? mergeTokens(defaultDesignTokens, config.tokens) : defaultDesignTokens
  }
}

/**
 * Merge design tokens with deep merging for nested objects
 */
export function mergeTokens(base: DesignTokens, override: Partial<DesignTokens>): DesignTokens {
  const result = { ...base }
  
  for (const [key, value] of Object.entries(override)) {
    if (value !== undefined) {
      if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
        (result as Record<string, unknown>)[key] = {
          ...((result as Record<string, unknown>)[key] as object),
          ...value
        }
      } else {
        (result as Record<string, unknown>)[key] = value
      }
    }
  }
  
  return result
}

/**
 * Predefined theme presets
 */
export const themePresets = {
  /**
   * Default Ory theme
   */
  default: createTheme({
    name: "default",
    tokens: defaultDesignTokens
  }),

  /**
   * Dark theme variant
   */
  dark: createTheme({
    name: "dark",
    darkMode: true,
    tokens: defaultDesignTokens
  }),

  /**
   * Minimalist theme with reduced visual weight
   */
  minimal: createTheme({
    name: "minimal",
    tokens: mergeTokens(defaultDesignTokens, {
      shadows: {
        xs: "none",
        sm: "none",
        base: "none",
        md: "0 1px 3px 0 rgb(0 0 0 / 0.05)",
        lg: "0 4px 6px -1px rgb(0 0 0 / 0.05)",
        xl: "0 10px 15px -3px rgb(0 0 0 / 0.05)",
        '2xl': "0 25px 50px -12px rgb(0 0 0 / 0.1)",
        inner: "inset 0 2px 4px 0 rgb(0 0 0 / 0.02)",
        none: "none"
      },
      borderRadius: {
        none: "0px",
        sm: "0px",
        base: "0px", 
        md: "0px",
        lg: "0px",
        xl: "0px",
        '2xl': "0px",
        '3xl': "0px",
        full: "0px"
      },
      colors: {
        ...defaultDesignTokens.colors,
        border: {
          default: "#f1f5f9",
          focus: "#3b82f6",
          hover: "#e2e8f0",
          disabled: "#f8fafc",
          danger: "#ef4444",
          success: "#22c55e"
        }
      }
    })
  }),

  /**
   * High contrast theme for accessibility
   */
  highContrast: createTheme({
    name: "high-contrast",
    tokens: mergeTokens(defaultDesignTokens, {
      colors: {
        ...defaultDesignTokens.colors,
        primary: {
          50: "#000000",
          100: "#1a1a1a",
          200: "#333333",
          300: "#4d4d4d",
          400: "#666666",
          500: "#000000",
          600: "#000000",
          700: "#000000",
          800: "#000000",
          900: "#000000",
          950: "#000000"
        },
        background: {
          primary: "#ffffff",
          secondary: "#ffffff",
          tertiary: "#f8f9fa",
          inverted: "#000000",
          overlay: "rgba(0, 0, 0, 0.9)"
        },
        foreground: {
          primary: "#000000",
          secondary: "#000000",
          tertiary: "#333333",
          inverted: "#ffffff",
          muted: "#666666"
        },
        border: {
          default: "#000000",
          focus: "#000000",
          hover: "#333333",
          disabled: "#cccccc",
          danger: "#cc0000",
          success: "#006600"
        }
      }
    })
  }),

  /**
   * Colorful theme with vibrant colors
   */
  vibrant: createTheme({
    name: "vibrant",
    tokens: mergeTokens(defaultDesignTokens, {
      colors: {
        ...defaultDesignTokens.colors,
        primary: {
          50: "#fdf2f8",
          100: "#fce7f3",
          200: "#fbcfe8",
          300: "#f9a8d4",
          400: "#f472b6",
          500: "#ec4899",
          600: "#db2777",
          700: "#be185d",
          800: "#9d174d",
          900: "#831843",
          950: "#500724"
        },
        semantic: {
          success: {
            50: "#ecfdf5",
            100: "#d1fae5",
            200: "#a7f3d0",
            300: "#6ee7b7",
            400: "#34d399",
            500: "#10b981",
            600: "#059669",
            700: "#047857",
            800: "#065f46",
            900: "#064e3b",
            950: "#022c22"
          },
          warning: {
            50: "#fffbeb",
            100: "#fef3c7",
            200: "#fde68a",
            300: "#fcd34d",
            400: "#fbbf24",
            500: "#f59e0b",
            600: "#d97706",
            700: "#b45309",
            800: "#92400e",
            900: "#78350f",
            950: "#451a03"
          },
          danger: {
            50: "#fef2f2",
            100: "#fee2e2",
            200: "#fecaca",
            300: "#fca5a5",
            400: "#f87171",
            500: "#ef4444",
            600: "#dc2626",
            700: "#b91c1c",
            800: "#991b1b",
            900: "#7f1d1d",
            950: "#450a0a"
          },
          info: {
            50: "#f0f9ff",
            100: "#e0f2fe",
            200: "#bae6fd",
            300: "#7dd3fc",
            400: "#38bdf8",
            500: "#0ea5e9",
            600: "#0284c7",
            700: "#0369a1",
            800: "#075985",
            900: "#0c4a6e",
            950: "#082f49"
          }
        }
      }
    })
  }),

  /**
   * Corporate/professional theme
   */
  corporate: createTheme({
    name: "corporate",
    tokens: mergeTokens(defaultDesignTokens, {
      colors: {
        ...defaultDesignTokens.colors,
        primary: {
          50: "#f0f9ff",
          100: "#e0f2fe",
          200: "#bae6fd",
          300: "#7dd3fc",
          400: "#38bdf8",
          500: "#0ea5e9",
          600: "#0284c7",
          700: "#0369a1",
          800: "#075985",
          900: "#0c4a6e",
          950: "#082f49"
        },
        secondary: {
          50: "#f8fafc",
          100: "#f1f5f9",
          200: "#e2e8f0",
          300: "#cbd5e1",
          400: "#94a3b8",
          500: "#64748b",
          600: "#475569",
          700: "#334155",
          800: "#1e293b",
          900: "#0f172a",
          950: "#020617"
        }
      },
      typography: {
        ...defaultDesignTokens.typography,
        fontFamily: {
          sans: ["Inter", "Helvetica Neue", "Arial", "sans-serif"],
          mono: ["Monaco", "Menlo", "monospace"],
          serif: ["Georgia", "Times New Roman", "serif"]
        }
      }
    })
  })
}

/**
 * Create a theme based on brand colors
 */
export function createBrandTheme(brandColors: {
  primary?: string
  secondary?: string
  accent?: string
}): ThemeConfig {
  // Convert hex colors to color scales (simplified)
  const generateColorScale = (baseColor: string) => {
    // This is a simplified version - in production you'd want a proper color generator
    return {
      50: lighten(baseColor, 0.9),
      100: lighten(baseColor, 0.8),
      200: lighten(baseColor, 0.6),
      300: lighten(baseColor, 0.4),
      400: lighten(baseColor, 0.2),
      500: baseColor,
      600: darken(baseColor, 0.1),
      700: darken(baseColor, 0.2),
      800: darken(baseColor, 0.3),
      900: darken(baseColor, 0.4),
      950: darken(baseColor, 0.5)
    }
  }

  const tokens = mergeTokens(defaultDesignTokens, {
    colors: {
      ...defaultDesignTokens.colors,
      ...(brandColors.primary && { primary: generateColorScale(brandColors.primary) }),
      ...(brandColors.secondary && { secondary: generateColorScale(brandColors.secondary) })
    }
  })

  return createTheme({
    name: "brand",
    tokens
  })
}

/**
 * Simple color manipulation utilities
 */
function lighten(color: string, amount: number): string {
  // Simplified - in production use a proper color manipulation library
  const hex = color.replace('#', '')
  const num = parseInt(hex, 16)
  const r = Math.min(255, Math.floor((num >> 16) + (255 - (num >> 16)) * amount))
  const g = Math.min(255, Math.floor(((num >> 8) & 0x00FF) + (255 - ((num >> 8) & 0x00FF)) * amount))
  const b = Math.min(255, Math.floor((num & 0x0000FF) + (255 - (num & 0x0000FF)) * amount))
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`
}

function darken(color: string, amount: number): string {
  // Simplified - in production use a proper color manipulation library
  const hex = color.replace('#', '')
  const num = parseInt(hex, 16)
  const r = Math.max(0, Math.floor((num >> 16) * (1 - amount)))
  const g = Math.max(0, Math.floor(((num >> 8) & 0x00FF) * (1 - amount)))
  const b = Math.max(0, Math.floor((num & 0x0000FF) * (1 - amount)))
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`
}

/**
 * Validate a theme configuration
 */
export function validateTheme(theme: ThemeConfig): { valid: boolean; errors: string[] } {
  const errors: string[] = []

  // Check required properties
  if (!theme.tokens) {
    errors.push("Theme must have tokens property")
  }

  if (!theme.name) {
    errors.push("Theme must have a name")
  }

  // Validate colors
  if (theme.tokens?.colors) {
    const { colors } = theme.tokens
    
    if (!colors.primary || !colors.secondary) {
      errors.push("Theme colors must include primary and secondary colors")
    }

    // Check color scale completeness
    const requiredShades = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950'] as const
    
    if (colors.primary) {
      const missingShades = requiredShades.filter(shade => !colors.primary[shade])
      if (missingShades.length > 0) {
        errors.push(`Primary colors missing shades: ${missingShades.join(', ')}`)
      }
    }
  }

  return {
    valid: errors.length === 0,
    errors
  }
}

/**
 * Get all available theme names
 */
export function getAvailableThemes(): string[] {
  return Object.keys(themePresets)
}

/**
 * Get a theme by name
 */
export function getThemeByName(name: string): ThemeConfig | undefined {
  return themePresets[name as keyof typeof themePresets]
}
