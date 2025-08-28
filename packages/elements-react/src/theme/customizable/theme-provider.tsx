// Copyright © 2025 Ory Corp
// SPDX-License-Identifier: Apache-2.0

import React, { createContext, useContext, useEffect, useMemo } from "react"
import { 
  DesignTokens, 
  defaultDesignTokens, 
  designTokensToCSS,
  generateCSSCustomProperties 
} from "./design-tokens"

/**
 * Theme configuration interface
 */
export interface ThemeConfig {
  /** Design tokens for the theme */
  tokens: DesignTokens
  /** Whether dark mode is enabled */
  darkMode?: boolean
  /** Custom CSS to inject */
  customCSS?: string
  /** Custom CSS custom properties */
  customProperties?: Record<string, string>
  /** Theme name/identifier */
  name?: string
}

/**
 * Theme context interface
 */
export interface ThemeContextValue {
  /** Current theme configuration */
  theme: ThemeConfig
  /** Update the theme */
  setTheme: (theme: Partial<ThemeConfig>) => void
  /** Switch between light and dark mode */
  toggleDarkMode: () => void
  /** Apply custom properties */
  applyCustomProperties: (properties: Record<string, string>) => void
  /** Inject custom CSS */
  injectCSS: (css: string) => void
}

/**
 * Theme context
 */
const ThemeContext = createContext<ThemeContextValue | undefined>(undefined)

/**
 * Hook to use the theme context
 */
export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider")
  }
  return context
}

/**
 * Props for the ThemeProvider component
 */
export interface ThemeProviderProps {
  /** Child components */
  children: React.ReactNode
  /** Initial theme configuration */
  initialTheme?: Partial<ThemeConfig>
  /** Container element to inject styles into (defaults to document.head) */
  container?: HTMLElement
  /** Style injection strategy */
  strategy?: "replace" | "append"
}

/**
 * Theme provider component that manages theme state and injects styles
 */
export function ThemeProvider({
  children,
  initialTheme = {},
  container,
  strategy = "replace"
}: ThemeProviderProps) {
  const [theme, setThemeState] = React.useState<ThemeConfig>(() => ({
    tokens: defaultDesignTokens,
    darkMode: false,
    name: "default",
    ...initialTheme
  }))

  // Style element reference for dynamic style injection
  const styleElementRef = React.useRef<HTMLStyleElement | null>(null)

  // Update theme function
  const setTheme = React.useCallback((newTheme: Partial<ThemeConfig>) => {
    setThemeState(current => ({
      ...current,
      ...newTheme,
      tokens: newTheme.tokens ? { ...current.tokens, ...newTheme.tokens } : current.tokens
    }))
  }, [])

  // Toggle dark mode
  const toggleDarkMode = React.useCallback(() => {
    setTheme({ darkMode: !theme.darkMode })
  }, [theme.darkMode, setTheme])

  // Apply custom properties
  const applyCustomProperties = React.useCallback((properties: Record<string, string>) => {
    setTheme({ customProperties: { ...theme.customProperties, ...properties } })
  }, [theme.customProperties, setTheme])

  // Inject custom CSS
  const injectCSS = React.useCallback((css: string) => {
    setTheme({ customCSS: css })
  }, [setTheme])

  // Generate CSS from current theme
  const generatedCSS = useMemo(() => {
    const baseCSS = designTokensToCSS(theme.tokens, ':root')
    
    // Dark mode CSS
    const darkModeCSS = theme.darkMode ? generateDarkModeCSS(theme.tokens) : ''
    
    // Custom properties CSS
    const customPropsCSS = theme.customProperties 
      ? generateCustomPropertiesCSS(theme.customProperties)
      : ''
    
    // Combine all CSS
    return [baseCSS, darkModeCSS, customPropsCSS, theme.customCSS].filter(Boolean).join('\n\n')
  }, [theme])

  // Effect to inject styles into the document
  useEffect(() => {
    const targetContainer = container || document.head
    
    if (!styleElementRef.current) {
      // Create new style element
      styleElementRef.current = document.createElement('style')
      styleElementRef.current.setAttribute('data-ory-theme', theme.name || 'default')
      targetContainer.appendChild(styleElementRef.current)
    }

    // Update styles
    if (strategy === "replace") {
      styleElementRef.current.textContent = generatedCSS
    } else {
      styleElementRef.current.textContent += '\n' + generatedCSS
    }

    // Cleanup function
    return () => {
      if (styleElementRef.current && styleElementRef.current.parentNode) {
        styleElementRef.current.parentNode.removeChild(styleElementRef.current)
        styleElementRef.current = null
      }
    }
  }, [generatedCSS, container, strategy, theme.name])

  // Add theme class to document element for CSS targeting
  useEffect(() => {
    const className = theme.darkMode ? 'ory-theme-dark' : 'ory-theme-light'
    document.documentElement.classList.remove('ory-theme-light', 'ory-theme-dark')
    document.documentElement.classList.add(className)
    document.documentElement.setAttribute('data-ory-theme', theme.darkMode ? 'dark' : 'light')
    
    return () => {
      document.documentElement.classList.remove(className)
      document.documentElement.removeAttribute('data-ory-theme')
    }
  }, [theme.darkMode])

  // Context value
  const contextValue: ThemeContextValue = useMemo(() => ({
    theme,
    setTheme,
    toggleDarkMode,
    applyCustomProperties,
    injectCSS
  }), [theme, setTheme, toggleDarkMode, applyCustomProperties, injectCSS])

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  )
}

/**
 * Generate dark mode CSS variations
 */
function generateDarkModeCSS(tokens: DesignTokens): string {
  // Create dark mode variants of colors
  const darkTokens: Partial<DesignTokens> = {
    colors: {
      ...tokens.colors,
      background: {
        primary: tokens.colors.neutral[900],
        secondary: tokens.colors.neutral[800],
        tertiary: tokens.colors.neutral[700],
        inverted: tokens.colors.background.primary,
        overlay: "rgba(0, 0, 0, 0.8)"
      },
      foreground: {
        primary: tokens.colors.neutral[100],
        secondary: tokens.colors.neutral[300],
        tertiary: tokens.colors.neutral[400],
        inverted: tokens.colors.foreground.primary,
        muted: tokens.colors.neutral[500]
      },
      border: {
        default: tokens.colors.neutral[700],
        focus: tokens.colors.primary[400],
        hover: tokens.colors.neutral[600],
        disabled: tokens.colors.neutral[800],
        danger: tokens.colors.semantic.danger[400],
        success: tokens.colors.semantic.success[400]
      }
    }
  }

  const darkProps = generateCSSCustomProperties(darkTokens as DesignTokens)
  
  const cssLines = Object.entries(darkProps).map(([prop, value]) => {
    return `  ${prop}: ${value};`
  })
  
  return `.ory-theme-dark {\n${cssLines.join('\n')}\n}`
}

/**
 * Generate CSS from custom properties
 */
function generateCustomPropertiesCSS(properties: Record<string, string>): string {
  const cssLines = Object.entries(properties).map(([prop, value]) => {
    const cssProperty = prop.startsWith('--') ? prop : `--${prop}`
    return `  ${cssProperty}: ${value};`
  })
  
  return `:root {\n${cssLines.join('\n')}\n}`
}

/**
 * Higher-order component to provide theme context
 */
export function withTheme<P extends object>(
  Component: React.ComponentType<P>,
  themeConfig?: Partial<ThemeConfig>
) {
  return function ThemedComponent(props: P) {
    return (
      <ThemeProvider initialTheme={themeConfig}>
        <Component {...props} />
      </ThemeProvider>
    )
  }
}

/**
 * Hook to get CSS custom properties for a component
 */
export function useCustomProperties(): Record<string, string> {
  const { theme } = useTheme()
  return useMemo(() => generateCSSCustomProperties(theme.tokens), [theme.tokens])
}

/**
 * Hook to get a specific design token value
 */
export function useDesignToken(path: string): string | undefined {
  const { theme } = useTheme()
  
  return useMemo(() => {
    const keys = path.split('.')
    let value: unknown = theme.tokens
    
    for (const key of keys) {
      if (value && typeof value === 'object' && key in value) {
        value = (value as Record<string, unknown>)[key]
      } else {
        return undefined
      }
    }
    
    return typeof value === 'string' ? value : undefined
  }, [theme.tokens, path])
}
