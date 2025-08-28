// Copyright © 2025 Ory Corp
// SPDX-License-Identifier: Apache-2.0

/**
 * Runtime Theme Management
 * 
 * Utilities for dynamically updating themes at runtime, persisting theme preferences,
 * and managing theme transitions.
 */

import { DesignTokens } from "./design-tokens"
import { ThemeConfig } from "./theme-provider"
import { themePresets } from "./theme-config"

/**
 * Theme storage interface for persistence
 */
export interface ThemeStorage {
  /** Save theme configuration */
  save(key: string, theme: ThemeConfig): Promise<void> | void
  /** Load theme configuration */
  load(key: string): Promise<ThemeConfig | null> | ThemeConfig | null
  /** Remove theme configuration */
  remove(key: string): Promise<void> | void
  /** List all saved theme keys */
  list(): Promise<string[]> | string[]
}

/**
 * Local storage implementation for theme persistence
 */
export class LocalStorageThemeStorage implements ThemeStorage {
  private prefix = 'ory-theme-'

  save(key: string, theme: ThemeConfig): void {
    try {
      localStorage.setItem(this.prefix + key, JSON.stringify(theme))
    } catch (error) {
      console.warn('Failed to save theme to localStorage:', error)
    }
  }

  load(key: string): ThemeConfig | null {
    try {
      const stored = localStorage.getItem(this.prefix + key)
      return stored ? JSON.parse(stored) as ThemeConfig : null
    } catch (error) {
      console.warn('Failed to load theme from localStorage:', error)
      return null
    }
  }

  remove(key: string): void {
    try {
      localStorage.removeItem(this.prefix + key)
    } catch (error) {
      console.warn('Failed to remove theme from localStorage:', error)
    }
  }

  list(): string[] {
    try {
      const keys: string[] = []
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i)
        if (key?.startsWith(this.prefix)) {
          keys.push(key.replace(this.prefix, ''))
        }
      }
      return keys
    } catch (error) {
      console.warn('Failed to list themes from localStorage:', error)
      return []
    }
  }
}

/**
 * Runtime theme manager
 */
export class RuntimeThemeManager {
  private storage: ThemeStorage
  private currentTheme: ThemeConfig | null = null
  private listeners: Array<(theme: ThemeConfig) => void> = []

  constructor(storage: ThemeStorage = new LocalStorageThemeStorage()) {
    this.storage = storage
  }

  /**
   * Set the current theme
   */
  setTheme(theme: ThemeConfig): void {
    this.currentTheme = theme
    this.notifyListeners(theme)
  }

  /**
   * Get the current theme
   */
  getCurrentTheme(): ThemeConfig | null {
    return this.currentTheme
  }

  /**
   * Save a theme configuration
   */
  async saveTheme(key: string, theme: ThemeConfig): Promise<void> {
    await this.storage.save(key, theme)
  }

  /**
   * Load a theme configuration
   */
  async loadTheme(key: string): Promise<ThemeConfig | null> {
    return await this.storage.load(key)
  }

  /**
   * Remove a saved theme
   */
  async removeTheme(key: string): Promise<void> {
    await this.storage.remove(key)
  }

  /**
   * List all saved themes
   */
  async listThemes(): Promise<string[]> {
    return await this.storage.list()
  }

  /**
   * Load and apply a theme by name
   */
  async applyTheme(key: string): Promise<boolean> {
    // First try to load from storage
    let theme = await this.loadTheme(key)
    
    // If not found in storage, try presets
    if (!theme) {
      theme = themePresets[key as keyof typeof themePresets]
    }

    if (theme) {
      this.setTheme(theme)
      return true
    }

    return false
  }

  /**
   * Update specific design tokens in the current theme
   */
  updateTokens(tokenUpdates: Partial<DesignTokens>): void {
    if (!this.currentTheme) {
      console.warn('No current theme to update')
      return
    }

    const updatedTheme: ThemeConfig = {
      ...this.currentTheme,
      tokens: {
        ...this.currentTheme.tokens,
        ...tokenUpdates
      }
    }

    this.setTheme(updatedTheme)
  }

  /**
   * Update custom CSS properties
   */
  updateCustomProperties(properties: Record<string, string>): void {
    if (!this.currentTheme) {
      console.warn('No current theme to update')
      return
    }

    const updatedTheme: ThemeConfig = {
      ...this.currentTheme,
      customProperties: {
        ...this.currentTheme.customProperties,
        ...properties
      }
    }

    this.setTheme(updatedTheme)
  }

  /**
   * Toggle dark mode
   */
  toggleDarkMode(): void {
    if (!this.currentTheme) {
      console.warn('No current theme to toggle')
      return
    }

    const updatedTheme: ThemeConfig = {
      ...this.currentTheme,
      darkMode: !this.currentTheme.darkMode
    }

    this.setTheme(updatedTheme)
  }

  /**
   * Add a theme change listener
   */
  addListener(listener: (theme: ThemeConfig) => void): () => void {
    this.listeners.push(listener)
    
    // Return unsubscribe function
    return () => {
      const index = this.listeners.indexOf(listener)
      if (index > -1) {
        this.listeners.splice(index, 1)
      }
    }
  }

  /**
   * Remove a theme change listener
   */
  removeListener(listener: (theme: ThemeConfig) => void): void {
    const index = this.listeners.indexOf(listener)
    if (index > -1) {
      this.listeners.splice(index, 1)
    }
  }

  /**
   * Notify all listeners of theme changes
   */
  private notifyListeners(theme: ThemeConfig): void {
    this.listeners.forEach(listener => {
      try {
        listener(theme)
      } catch (error) {
        console.error('Error in theme listener:', error)
      }
    })
  }
}

/**
 * Global runtime theme manager instance
 */
export const runtimeThemeManager = new RuntimeThemeManager()

/**
 * Theme animation utilities
 */
export class ThemeAnimator {
  private static animationDuration = 300 // ms
  private static animationEasing = 'cubic-bezier(0.4, 0, 0.2, 1)'

  /**
   * Animate between two themes
   */
  static animateThemeTransition(
    fromTheme: ThemeConfig,
    toTheme: ThemeConfig,
    element: HTMLElement = document.documentElement
  ): Promise<void> {
    return new Promise(resolve => {
      // Add transition styles
      const originalTransition = element.style.transition
      element.style.transition = `all ${this.animationDuration}ms ${this.animationEasing}`

      // Apply new theme
      this.applyThemeToElement(toTheme, element)

      // Remove transition after animation
      setTimeout(() => {
        element.style.transition = originalTransition
        resolve()
      }, this.animationDuration)
    })
  }

  /**
   * Apply theme styles to an element
   */
  static applyThemeToElement(theme: ThemeConfig, element: HTMLElement): void {
    // Apply CSS custom properties
    const properties = this.themeToCustomProperties(theme)
    
    Object.entries(properties).forEach(([property, value]) => {
      element.style.setProperty(property, value)
    })

    // Update theme class
    element.classList.remove('ory-theme-light', 'ory-theme-dark')
    element.classList.add(theme.darkMode ? 'ory-theme-dark' : 'ory-theme-light')
    element.setAttribute('data-ory-theme', theme.darkMode ? 'dark' : 'light')
  }

  /**
   * Convert theme to CSS custom properties
   */
  private static themeToCustomProperties(theme: ThemeConfig): Record<string, string> {
    const properties: Record<string, string> = {}

    // Convert design tokens to CSS properties
    if (theme.tokens.colors) {
      // Primary colors
      Object.entries(theme.tokens.colors.primary).forEach(([key, value]) => {
        properties[`--color-primary-${key}`] = value
      })

      // Background colors
      Object.entries(theme.tokens.colors.background).forEach(([key, value]) => {
        properties[`--color-background-${key}`] = value
      })

      // Foreground colors
      Object.entries(theme.tokens.colors.foreground).forEach(([key, value]) => {
        properties[`--color-foreground-${key}`] = value
      })

      // Border colors
      Object.entries(theme.tokens.colors.border).forEach(([key, value]) => {
        properties[`--color-border-${key}`] = value
      })
    }

    // Add custom properties
    if (theme.customProperties) {
      Object.entries(theme.customProperties).forEach(([key, value]) => {
        const cssProperty = key.startsWith('--') ? key : `--${key}`
        properties[cssProperty] = value
      })
    }

    return properties
  }
}

/**
 * Utility to detect user's preferred color scheme
 */
export function detectPreferredTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') {
    return 'light'
  }

  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark'
  }

  return 'light'
}

/**
 * Watch for system theme changes
 */
export function watchSystemTheme(callback: (theme: 'light' | 'dark') => void): () => void {
  if (typeof window === 'undefined') {
    return () => {}
  }

  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
  
  const listener = (e: MediaQueryListEvent) => {
    callback(e.matches ? 'dark' : 'light')
  }

  mediaQuery.addEventListener('change', listener)

  return () => {
    mediaQuery.removeEventListener('change', listener)
  }
}

/**
 * Auto-apply theme based on system preference
 */
export function autoApplySystemTheme(manager: RuntimeThemeManager = runtimeThemeManager): () => void {
  // Apply initial theme
  const preferredTheme = detectPreferredTheme()
  void manager.applyTheme(preferredTheme)

  // Watch for changes
  return watchSystemTheme((theme) => {
    void manager.applyTheme(theme)
  })
}
