# Fully Customizable Theme System

This directory contains a complete theming solution for Ory Elements React that provides maximum customizability for all UI components.

## Features

✅ **Complete Style Customization** - Customize every aspect of component styling
✅ **Design Tokens** - Centralized design system with CSS custom properties
✅ **Type-Safe Variants** - Component variants powered by class-variance-authority (cva)
✅ **Runtime Theme Switching** - Change themes dynamically with smooth animations
✅ **Dark/Light Mode** - Built-in support with system preference detection
✅ **Theme Presets** - Pre-built themes (default, dark, minimal, high-contrast, vibrant, corporate)
✅ **Persistent Storage** - Themes persist across browser sessions
✅ **HOC Support** - Easily wrap existing components with custom styling

## Architecture

```
/theme/customizable/
├── index.ts                  # Main entry point
├── design-tokens.ts          # Design system tokens and CSS variables
├── style-variants.ts         # cva-based component style variants
├── theme-provider.tsx        # React context and provider
├── theme-config.ts           # Theme creation and management utilities
├── runtime-theme.ts          # Runtime theme switching and persistence
├── component-styles.tsx      # Customizable component implementations
└── README.md                 # This file
```

## Quick Start

### 1. Wrap your app with the theme provider

```tsx
import { CustomizableThemeProvider } from './theme/customizable'

function App() {
  return (
    <CustomizableThemeProvider initialTheme="default">
      <YourAppContent />
    </CustomizableThemeProvider>
  )
}
```

### 2. Use customizable components

```tsx
import { 
  CustomizableButton, 
  CustomizableInput, 
  CustomizableCard 
} from './theme/customizable'

function MyComponent() {
  return (
    <CustomizableCard>
      <CustomizableInput 
        label="Email"
        variant="outline" 
        size="medium"
      />
      <CustomizableButton 
        variant="primary" 
        size="large"
      >
        Submit
      </CustomizableButton>
    </CustomizableCard>
  )
}
```

### 3. Switch themes at runtime

```tsx
import { useThemeManager } from './theme/customizable'

function ThemeSelector() {
  const { currentTheme, setTheme, toggleDarkMode } = useThemeManager()
  
  return (
    <div>
      <select 
        value={currentTheme.name} 
        onChange={(e) => setTheme(e.target.value)}
      >
        <option value="default">Default</option>
        <option value="dark">Dark</option>
        <option value="minimal">Minimal</option>
        <option value="vibrant">Vibrant</option>
      </select>
      
      <button onClick={toggleDarkMode}>
        {currentTheme.darkMode ? '☀️' : '🌙'}
      </button>
    </div>
  )
}
```

## Advanced Usage

### Creating Custom Themes

```tsx
import { createTheme, mergeThemes } from './theme/customizable'

const myCustomTheme = createTheme({
  name: 'custom',
  colors: {
    primary: '#ff6b35',
    secondary: '#4ecdc4',
    background: '#f7f7f7',
    // ... all other color tokens
  },
  spacing: {
    xs: '4px',
    sm: '8px',
    // ... all other spacing tokens
  }
  // ... other design tokens
})

// Merge with existing theme
const enhancedTheme = mergeThemes(defaultTheme, myCustomTheme)
```

### Using Design Tokens

```tsx
import { useDesignTokens } from './theme/customizable'

function MyComponent() {
  const tokens = useDesignTokens()
  
  return (
    <div style={{
      backgroundColor: tokens.colors.background,
      padding: tokens.spacing.medium,
      borderRadius: tokens.borderRadius.medium
    }}>
      Content with design tokens
    </div>
  )
}
```

### Style Variants with cva

```tsx
import { buttonVariants } from './theme/customizable'

// Use variants directly
const buttonClasses = buttonVariants({
  variant: 'primary',
  size: 'large',
  state: 'default'
})

// Or create custom variant configs
const customButton = cva(buttonVariants.base, {
  variants: {
    ...buttonVariants.variants,
    customVariant: {
      special: 'bg-gradient-to-r from-purple-500 to-pink-500'
    }
  }
})
```

### Wrapping Existing Components

```tsx
import { withCustomizableStyles } from './theme/customizable'

const MyExistingComponent = ({ className, children }) => (
  <div className={className}>{children}</div>
)

const CustomizedComponent = withCustomizableStyles(
  MyExistingComponent, 
  'myComponent'
)
```

## Component Styling API

All customizable components accept these common props:

- `variant` - Style variant (primary, secondary, outline, ghost, etc.)
- `size` - Component size (small, medium, large, etc.)
- `state` - Component state (default, hover, focus, disabled, etc.)
- `styles` - Direct CSS custom properties override
- `className` - Additional CSS classes

## Theme Structure

```typescript
interface DesignTokens {
  colors: {
    primary: string
    secondary: string
    background: string
    foreground: string
    // ... 50+ color tokens
  }
  spacing: {
    xs: string
    sm: string
    medium: string
    // ... spacing scale
  }
  typography: {
    fontSize: Record<string, string>
    fontWeight: Record<string, string>
    lineHeight: Record<string, string>
    fontFamily: Record<string, string>
  }
  borderRadius: Record<string, string>
  boxShadow: Record<string, string>
  animation: Record<string, string>
}
```

## CSS Custom Properties

All design tokens are exposed as CSS custom properties:

```css
:root {
  --color-primary: #3b82f6;
  --color-secondary: #64748b;
  --spacing-medium: 16px;
  --border-radius-medium: 8px;
  /* ... all tokens */
}
```

## TypeScript Support

Full TypeScript support with:
- Strongly typed design tokens
- Component prop validation  
- Theme configuration validation
- IDE autocomplete for all variants and tokens

## Performance

- CSS custom properties for optimal runtime performance
- Minimal JavaScript bundle impact
- Tree-shakeable exports
- Efficient re-renders with React.memo and useMemo

## Browser Support

- All modern browsers (Chrome, Firefox, Safari, Edge)
- CSS custom properties support required
- Graceful fallbacks for older browsers

---

This system provides the foundation for a completely customizable design system while maintaining excellent developer experience and performance.
