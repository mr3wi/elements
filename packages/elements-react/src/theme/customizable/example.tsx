/**
 * Example integration of the customizable theme system
 *
 * This file demonstrates how to integrate and use the new customizable
 * theme system in your Ory Elements React application.
 */

import React from "react"
import {
  CustomizableThemeProvider,
  CustomizableButton,
  CustomizableInput,
  CustomizableCard,
  useThemeManager,
  useDesignTokens,
  createTheme,
  themePresets,
} from "./index"

// Example 1: Basic App Setup
export function ThemedApp() {
  return (
    <CustomizableThemeProvider initialTheme="default">
      <AppContent />
    </CustomizableThemeProvider>
  )
}

// Example 2: Using Customizable Components
function AppContent() {
  return (
    <div className="space-y-6 p-8">
      <CustomizableCard>
        <h2 className="mb-4 text-lg font-semibold">Login Form</h2>

        <div className="space-y-4">
          <CustomizableInput
            label="Email"
            type="email"
            variant="filled"
            size="md"
            placeholder="Enter your email"
          />

          <CustomizableInput
            label="Password"
            type="password"
            variant="filled"
            size="md"
            placeholder="Enter your password"
          />

          <CustomizableButton variant="primary" size="lg" className="w-full">
            Sign In
          </CustomizableButton>
        </div>
      </CustomizableCard>

      <ThemeSelector />
    </div>
  )
}

// Example 3: Theme Switching
function ThemeSelector() {
  const { currentTheme, setTheme, toggleDarkMode } = useThemeManager()

  const presetNames = Object.keys(themePresets)

  return (
    <CustomizableCard>
      <h3 className="text-md font-medium mb-3">Theme Settings</h3>

      <div className="flex gap-4 items-center">
        <div>
          <label className="block text-sm font-medium mb-1">Theme Preset</label>
          <select
            value={currentTheme.name}
            onChange={(e) => setTheme(e.target.value)}
            className="px-3 py-2 border rounded-md"
          >
            {presetNames.map((name) => (
              <option key={name} value={name}>
                {name.charAt(0).toUpperCase() + name.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Dark Mode</label>
          <CustomizableButton
            variant="outline"
            size="medium"
            onClick={toggleDarkMode}
          >
            {currentTheme.darkMode ? "☀️ Light" : "🌙 Dark"}
          </CustomizableButton>
        </div>
      </div>
    </CustomizableCard>
  )
}

// Example 4: Custom Theme Creation
export function createCustomTheme() {
  return createTheme({
    name: "custom-brand",
    colors: {
      primary: "#6366f1", // Indigo
      secondary: "#8b5cf6", // Violet
      success: "#10b981", // Emerald
      warning: "#f59e0b", // Amber
      error: "#ef4444", // Red
      background: "#ffffff",
      foreground: "#1f2937",
      // ... other required color tokens
    },
    spacing: {
      xs: "4px",
      sm: "8px",
      medium: "16px",
      large: "24px",
      xl: "32px",
    },
    borderRadius: {
      small: "4px",
      medium: "8px",
      large: "12px",
    },
    // ... other design tokens
  })
}

// Example 5: Using Design Tokens Directly
function CustomStyledComponent() {
  const tokens = useDesignTokens()

  return (
    <div
      style={{
        backgroundColor: tokens.colors.background,
        color: tokens.colors.foreground,
        padding: tokens.spacing.medium,
        borderRadius: tokens.borderRadius.medium,
        border: `1px solid ${tokens.colors.border}`,
        boxShadow: tokens.boxShadow.medium,
      }}
    >
      This component uses design tokens directly for styling
    </div>
  )
}

// Example 6: Advanced Theme Usage
export function AdvancedThemeExample() {
  const [customTheme, setCustomTheme] = React.useState(null)

  React.useEffect(() => {
    // Load custom theme asynchronously
    const loadCustomTheme = async () => {
      const theme = createCustomTheme()
      setCustomTheme(theme)
    }

    loadCustomTheme()
  }, [])

  if (!customTheme) {
    return <div>Loading theme...</div>
  }

  return (
    <CustomizableThemeProvider theme={customTheme}>
      <div className="min-h-screen bg-[var(--color-background)]">
        <CustomStyledComponent />
        <AppContent />
      </div>
    </CustomizableThemeProvider>
  )
}

export default ThemedApp
