// Copyright © 2025 Ory Corp
// SPDX-License-Identifier: Apache-2.0

/**
 * Comprehensive Design Tokens System
 * 
 * Defines all design tokens used throughout the Ory Elements system.
 * These tokens provide a centralized way to manage all design decisions.
 */

export interface DesignTokens {
  // Color palette
  colors: {
    // Primary brand colors
    primary: ColorScale
    // Secondary colors
    secondary: ColorScale
    // Neutral/gray colors
    neutral: ColorScale
    // Semantic colors
    semantic: {
      success: ColorScale
      warning: ColorScale
      danger: ColorScale
      info: ColorScale
    }
    // Background colors
    background: {
      primary: string
      secondary: string
      tertiary: string
      inverted: string
      overlay: string
    }
    // Foreground/text colors
    foreground: {
      primary: string
      secondary: string
      tertiary: string
      inverted: string
      muted: string
    }
    // Border colors
    border: {
      default: string
      focus: string
      hover: string
      disabled: string
      danger: string
      success: string
    }
  }

  // Typography scale
  typography: {
    // Font families
    fontFamily: {
      sans: string[]
      mono: string[]
      serif: string[]
    }
    // Font sizes
    fontSize: {
      xs: string
      sm: string
      base: string
      lg: string
      xl: string
      '2xl': string
      '3xl': string
      '4xl': string
      '5xl': string
    }
    // Font weights
    fontWeight: {
      thin: number
      light: number
      normal: number
      medium: number
      semibold: number
      bold: number
      extrabold: number
    }
    // Line heights
    lineHeight: {
      tight: number
      normal: number
      relaxed: number
      loose: number
    }
    // Letter spacing
    letterSpacing: {
      tight: string
      normal: string
      wide: string
    }
  }

  // Spacing scale
  spacing: {
    0: string
    px: string
    0.5: string
    1: string
    1.5: string
    2: string
    2.5: string
    3: string
    3.5: string
    4: string
    5: string
    6: string
    7: string
    8: string
    9: string
    10: string
    11: string
    12: string
    14: string
    16: string
    20: string
    24: string
    28: string
    32: string
    36: string
    40: string
    44: string
    48: string
    52: string
    56: string
    60: string
    64: string
    72: string
    80: string
    96: string
  }

  // Border radius
  borderRadius: {
    none: string
    sm: string
    base: string
    md: string
    lg: string
    xl: string
    '2xl': string
    '3xl': string
    full: string
  }

  // Shadows
  shadows: {
    xs: string
    sm: string
    base: string
    md: string
    lg: string
    xl: string
    '2xl': string
    inner: string
    none: string
  }

  // Animation & transitions
  animation: {
    duration: {
      fast: string
      normal: string
      slow: string
    }
    easing: {
      linear: string
      easeIn: string
      easeOut: string
      easeInOut: string
    }
  }

  // Z-index scale
  zIndex: {
    0: number
    10: number
    20: number
    30: number
    40: number
    50: number
    auto: string
  }

  // Breakpoints
  breakpoints: {
    xs: string
    sm: string
    md: string
    lg: string
    xl: string
    '2xl': string
  }
}

export interface ColorScale {
  50: string
  100: string
  200: string
  300: string
  400: string
  500: string
  600: string
  700: string
  800: string
  900: string
  950: string
}

/**
 * Default design tokens that match the current Ory Elements design
 */
export const defaultDesignTokens: DesignTokens = {
  colors: {
    primary: {
      50: "#eff6ff",
      100: "#dbeafe", 
      200: "#bfdbfe",
      300: "#93c5fd",
      400: "#60a5fa",
      500: "#3b82f6",
      600: "#2563eb",
      700: "#1d4ed8",
      800: "#1e40af",
      900: "#1e3a8a",
      950: "#172554"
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
    },
    neutral: {
      50: "#f9fafb",
      100: "#f3f4f6",
      200: "#e5e7eb",
      300: "#d1d5db",
      400: "#9ca3af",
      500: "#6b7280",
      600: "#4b5563",
      700: "#374151",
      800: "#1f2937",
      900: "#111827",
      950: "#030712"
    },
    semantic: {
      success: {
        50: "#f0fdf4",
        100: "#dcfce7",
        200: "#bbf7d0",
        300: "#86efac",
        400: "#4ade80",
        500: "#22c55e",
        600: "#16a34a",
        700: "#15803d",
        800: "#166534",
        900: "#14532d",
        950: "#052e16"
      },
      warning: {
        50: "#fefce8",
        100: "#fef9c3",
        200: "#fef08a",
        300: "#fde047",
        400: "#facc15",
        500: "#eab308",
        600: "#ca8a04",
        700: "#a16207",
        800: "#854d0e",
        900: "#713f12",
        950: "#422006"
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
        50: "#eff6ff",
        100: "#dbeafe",
        200: "#bfdbfe",
        300: "#93c5fd",
        400: "#60a5fa",
        500: "#3b82f6",
        600: "#2563eb",
        700: "#1d4ed8",
        800: "#1e40af",
        900: "#1e3a8a",
        950: "#172554"
      }
    },
    background: {
      primary: "#ffffff",
      secondary: "#f8fafc",
      tertiary: "#f1f5f9",
      inverted: "#0f172a",
      overlay: "rgba(0, 0, 0, 0.5)"
    },
    foreground: {
      primary: "#0f172a",
      secondary: "#334155",
      tertiary: "#64748b",
      inverted: "#ffffff",
      muted: "#94a3b8"
    },
    border: {
      default: "#e2e8f0",
      focus: "#3b82f6",
      hover: "#cbd5e1",
      disabled: "#f1f5f9",
      danger: "#ef4444",
      success: "#22c55e"
    }
  },
  
  typography: {
    fontFamily: {
      sans: ["Inter", "system-ui", "sans-serif"],
      mono: ["Fira Code", "monospace"],
      serif: ["Georgia", "serif"]
    },
    fontSize: {
      xs: "0.75rem",
      sm: "0.875rem", 
      base: "1rem",
      lg: "1.125rem",
      xl: "1.25rem",
      '2xl': "1.5rem",
      '3xl': "1.875rem",
      '4xl': "2.25rem",
      '5xl': "3rem"
    },
    fontWeight: {
      thin: 100,
      light: 300,
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
      extrabold: 800
    },
    lineHeight: {
      tight: 1.25,
      normal: 1.5,
      relaxed: 1.625,
      loose: 2
    },
    letterSpacing: {
      tight: "-0.025em",
      normal: "0em",
      wide: "0.025em"
    }
  },

  spacing: {
    0: "0px",
    px: "1px",
    0.5: "0.125rem",
    1: "0.25rem", 
    1.5: "0.375rem",
    2: "0.5rem",
    2.5: "0.625rem",
    3: "0.75rem",
    3.5: "0.875rem",
    4: "1rem",
    5: "1.25rem",
    6: "1.5rem",
    7: "1.75rem",
    8: "2rem",
    9: "2.25rem",
    10: "2.5rem",
    11: "2.75rem",
    12: "3rem",
    14: "3.5rem",
    16: "4rem",
    20: "5rem",
    24: "6rem",
    28: "7rem",
    32: "8rem",
    36: "9rem",
    40: "10rem",
    44: "11rem",
    48: "12rem",
    52: "13rem",
    56: "14rem",
    60: "15rem",
    64: "16rem",
    72: "18rem",
    80: "20rem",
    96: "24rem"
  },

  borderRadius: {
    none: "0px",
    sm: "0.125rem",
    base: "0.25rem",
    md: "0.375rem",
    lg: "0.5rem",
    xl: "0.75rem",
    '2xl': "1rem",
    '3xl': "1.5rem",
    full: "9999px"
  },

  shadows: {
    xs: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
    sm: "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
    base: "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
    md: "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
    lg: "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
    xl: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
    '2xl': "0 25px 50px -12px rgb(0 0 0 / 0.25)",
    inner: "inset 0 2px 4px 0 rgb(0 0 0 / 0.05)",
    none: "none"
  },

  animation: {
    duration: {
      fast: "150ms",
      normal: "300ms", 
      slow: "500ms"
    },
    easing: {
      linear: "linear",
      easeIn: "cubic-bezier(0.4, 0, 1, 1)",
      easeOut: "cubic-bezier(0, 0, 0.2, 1)",
      easeInOut: "cubic-bezier(0.4, 0, 0.2, 1)"
    }
  },

  zIndex: {
    0: 0,
    10: 10,
    20: 20,
    30: 30,
    40: 40,
    50: 50,
    auto: "auto"
  },

  breakpoints: {
    xs: "475px",
    sm: "640px",
    md: "768px",
    lg: "1024px",
    xl: "1280px",
    '2xl': "1536px"
  }
}

/**
 * Generate CSS custom properties from design tokens
 */
export function generateCSSCustomProperties(tokens: DesignTokens): Record<string, string> {
  const cssProps: Record<string, string> = {}
  
  // Colors
  Object.entries(tokens.colors.primary).forEach(([key, value]) => {
    cssProps[`--color-primary-${key}`] = value
  })
  
  Object.entries(tokens.colors.secondary).forEach(([key, value]) => {
    cssProps[`--color-secondary-${key}`] = value
  })
  
  Object.entries(tokens.colors.neutral).forEach(([key, value]) => {
    cssProps[`--color-neutral-${key}`] = value
  })
  
  Object.entries(tokens.colors.semantic).forEach(([semanticKey, scale]) => {
    Object.entries(scale).forEach(([key, value]) => {
      cssProps[`--color-${semanticKey}-${key}`] = value
    })
  })
  
  Object.entries(tokens.colors.background).forEach(([key, value]) => {
    cssProps[`--color-background-${key}`] = value
  })
  
  Object.entries(tokens.colors.foreground).forEach(([key, value]) => {
    cssProps[`--color-foreground-${key}`] = value
  })
  
  Object.entries(tokens.colors.border).forEach(([key, value]) => {
    cssProps[`--color-border-${key}`] = value
  })
  
  // Typography
  Object.entries(tokens.typography.fontFamily).forEach(([key, value]) => {
    cssProps[`--font-family-${key}`] = value.join(', ')
  })
  
  Object.entries(tokens.typography.fontSize).forEach(([key, value]) => {
    cssProps[`--font-size-${key}`] = value
  })
  
  Object.entries(tokens.typography.fontWeight).forEach(([key, value]) => {
    cssProps[`--font-weight-${key}`] = value.toString()
  })
  
  Object.entries(tokens.typography.lineHeight).forEach(([key, value]) => {
    cssProps[`--line-height-${key}`] = value.toString()
  })
  
  Object.entries(tokens.typography.letterSpacing).forEach(([key, value]) => {
    cssProps[`--letter-spacing-${key}`] = value
  })
  
  // Spacing
  Object.entries(tokens.spacing).forEach(([key, value]) => {
    cssProps[`--spacing-${key}`] = value
  })
  
  // Border radius
  Object.entries(tokens.borderRadius).forEach(([key, value]) => {
    cssProps[`--border-radius-${key}`] = value
  })
  
  // Shadows
  Object.entries(tokens.shadows).forEach(([key, value]) => {
    cssProps[`--shadow-${key}`] = value
  })
  
  // Animation
  Object.entries(tokens.animation.duration).forEach(([key, value]) => {
    cssProps[`--duration-${key}`] = value
  })
  
  Object.entries(tokens.animation.easing).forEach(([key, value]) => {
    cssProps[`--easing-${key}`] = value
  })
  
  // Z-index
  Object.entries(tokens.zIndex).forEach(([key, value]) => {
    cssProps[`--z-index-${key}`] = value.toString()
  })
  
  return cssProps
}

/**
 * Create a CSS string from design tokens
 */
export function designTokensToCSS(tokens: DesignTokens, selector: string = ':root'): string {
  const props = generateCSSCustomProperties(tokens)
  
  const cssLines = Object.entries(props).map(([prop, value]) => {
    return `  ${prop}: ${value};`
  })
  
  return `${selector} {\n${cssLines.join('\n')}\n}`
}
