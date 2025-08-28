// Copyright © 2025 Ory Corp
// SPDX-License-Identifier: Apache-2.0

/**
 * Customizable Component Styles
 * 
 * Enhanced components that utilize the new style variant system and theme provider.
 * These components are fully customizable through design tokens and style variants.
 */

import React from "react"
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { 
  buttonVariants, 
  inputVariants, 
  cardVariants, 
  labelVariants, 
  messageVariants,
  type ButtonVariants,
  type InputVariants,
  type CardVariants,
  type LabelVariants,
  type MessageVariants
} from "./style-variants"
import { useTheme } from "./theme-provider"

// Local cn function to avoid import issues
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Enhanced Button component with full customization
 */
export interface CustomizableButtonProps 
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'type'>,
          ButtonVariants {
  /** Button type */
  type?: 'button' | 'submit' | 'reset'
  /** Loading state */
  loading?: boolean
  /** Icon to display */
  icon?: React.ReactNode
  /** Position of the icon */
  iconPosition?: 'left' | 'right'
  /** Custom styles to merge */
  styles?: string
}

export const CustomizableButton = React.forwardRef<HTMLButtonElement, CustomizableButtonProps>(
  ({ 
    className, 
    intent, 
    size, 
    fullWidth, 
    loading, 
    icon, 
    iconPosition = 'left',
    styles,
    children, 
    disabled,
    type = 'button',
    ...props 
  }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || loading}
        className={cn(
          buttonVariants({ intent, size, fullWidth, loading }),
          styles,
          className
        )}
        {...props}
      >
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
          </div>
        )}
        {icon && iconPosition === 'left' && !loading && (
          <span className="flex-shrink-0">{icon}</span>
        )}
        {children && (
          <span className={loading ? "opacity-0" : ""}>{children}</span>
        )}
        {icon && iconPosition === 'right' && !loading && (
          <span className="flex-shrink-0">{icon}</span>
        )}
      </button>
    )
  }
)

CustomizableButton.displayName = "CustomizableButton"

/**
 * Enhanced Input component with full customization
 */
export interface CustomizableInputProps 
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'>,
          InputVariants {
  /** Input label */
  label?: string
  /** Helper text */
  helperText?: string
  /** Error message */
  error?: string
  /** Success message */
  success?: string
  /** Icon to display */
  icon?: React.ReactNode
  /** Position of the icon */
  iconPosition?: 'left' | 'right'
  /** Custom styles to merge */
  styles?: string
}

export const CustomizableInput = React.forwardRef<HTMLInputElement, CustomizableInputProps>(
  ({ 
    className,
    variant,
    size,
    state,
    label,
    helperText,
    error,
    success,
    icon,
    iconPosition = 'left',
    styles,
    id,
    ...props 
  }, ref) => {
    const generatedId = React.useId()
    const inputId = id || generatedId
    const helperTextId = `${inputId}-helper`
    const errorId = `${inputId}-error`
    
    // Determine state based on error/success
    const inputState = error ? 'error' : success ? 'success' : state

    return (
      <div className="w-full">
        {label && (
          <CustomizableLabel htmlFor={inputId} className="mb-2">
            {label}
          </CustomizableLabel>
        )}
        
        <div className="relative">
          {icon && iconPosition === 'left' && (
            <div className="absolute top-1/2 left-3 -translate-y-1/2 text-[var(--color-foreground-tertiary)]">
              {icon}
            </div>
          )}
          
          <input
            ref={ref}
            id={inputId}
            className={cn(
              inputVariants({ variant, size, state: inputState }),
              icon && iconPosition === 'left' && "pl-10",
              icon && iconPosition === 'right' && "pr-10",
              styles,
              className
            )}
            aria-describedby={cn(
              helperText && helperTextId,
              error && errorId
            )}
            aria-invalid={!!error}
            {...props}
          />
          
          {icon && iconPosition === 'right' && (
            <div className="absolute top-1/2 right-3 -translate-y-1/2 text-[var(--color-foreground-tertiary)]">
              {icon}
            </div>
          )}
        </div>
        
        {(helperText || error || success) && (
          <div className="mt-1 space-y-1">
            {error && (
              <CustomizableMessage
                id={errorId}
                type="error"
                size="sm"
              >
                {error}
              </CustomizableMessage>
            )}
            {success && !error && (
              <CustomizableMessage
                type="success"
                size="sm"
              >
                {success}
              </CustomizableMessage>
            )}
            {helperText && !error && !success && (
              <p 
                id={helperTextId}
                className="text-sm text-[var(--color-foreground-tertiary)]"
              >
                {helperText}
              </p>
            )}
          </div>
        )}
      </div>
    )
  }
)

CustomizableInput.displayName = "CustomizableInput"

/**
 * Enhanced Card component with full customization
 */
export interface CustomizableCardProps 
  extends React.HTMLAttributes<HTMLDivElement>,
          CardVariants {
  /** Custom styles to merge */
  styles?: string
}

export const CustomizableCard = React.forwardRef<HTMLDivElement, CustomizableCardProps>(
  ({ className, variant, padding, styles, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          cardVariants({ variant, padding }),
          styles,
          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }
)

CustomizableCard.displayName = "CustomizableCard"

/**
 * Enhanced Label component with full customization
 */
export interface CustomizableLabelProps 
  extends React.LabelHTMLAttributes<HTMLLabelElement>,
          LabelVariants {
  /** Custom styles to merge */
  styles?: string
}

export const CustomizableLabel = React.forwardRef<HTMLLabelElement, CustomizableLabelProps>(
  ({ className, size, required, variant, styles, children, ...props }, ref) => {
    return (
      <label
        ref={ref}
        className={cn(
          labelVariants({ size, required, variant }),
          styles,
          className
        )}
        {...props}
      >
        {children}
      </label>
    )
  }
)

CustomizableLabel.displayName = "CustomizableLabel"

/**
 * Enhanced Message component for notifications
 */
export interface CustomizableMessageProps 
  extends React.HTMLAttributes<HTMLDivElement>,
          MessageVariants {
  /** Icon to display */
  icon?: React.ReactNode
  /** Custom styles to merge */
  styles?: string
  /** Whether the message can be dismissed */
  dismissible?: boolean
  /** Callback when message is dismissed */
  onDismiss?: () => void
}

export const CustomizableMessage = React.forwardRef<HTMLDivElement, CustomizableMessageProps>(
  ({ 
    className, 
    type, 
    size, 
    icon, 
    styles, 
    dismissible, 
    onDismiss, 
    children, 
    ...props 
  }, ref) => {
    const defaultIcons = {
      info: (
        <svg className="h-5 w-5 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
        </svg>
      ),
      success: (
        <svg className="h-5 w-5 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
        </svg>
      ),
      warning: (
        <svg className="h-5 w-5 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
        </svg>
      ),
      error: (
        <svg className="h-5 w-5 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
        </svg>
      )
    }

    return (
      <div
        ref={ref}
        role="alert"
        className={cn(
          messageVariants({ type, size }),
          styles,
          className
        )}
        {...props}
      >
        {icon || defaultIcons[type || 'info']}
        <div className="flex-1">{children}</div>
        {dismissible && onDismiss && (
          <button
            type="button"
            onClick={onDismiss}
            className="ml-2 flex-shrink-0 rounded p-1 hover:bg-black/10 focus:bg-black/10 focus:outline-none"
            aria-label="Dismiss"
          >
            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        )}
      </div>
    )
  }
)

CustomizableMessage.displayName = "CustomizableMessage"

/**
 * Hook to get component-specific styles from theme
 */
export function useComponentStyles(component: string) {
  const { theme } = useTheme()
  
  return React.useMemo(() => {
    // Return component-specific custom properties and styles
    const componentPrefix = `--${component}-`
    const componentStyles: Record<string, string> = {}
    
    if (theme.customProperties) {
      Object.entries(theme.customProperties).forEach(([key, value]) => {
        if (key.startsWith(componentPrefix)) {
          componentStyles[key] = value
        }
      })
    }
    
    return componentStyles
  }, [theme.customProperties, component])
}

/**
 * Higher-order component to inject theme styles
 */
export function withCustomizableStyles<P extends object>(
  Component: React.ComponentType<P>,
  componentName: string
) {
  const WrappedComponent = React.forwardRef<unknown, P>((props, _ref) => {
    const styles = useComponentStyles(componentName)
    
    return (
      <div style={styles}>
        {React.createElement(Component, props as P & React.Attributes)}
      </div>
    )
  })
  
  WrappedComponent.displayName = `withCustomizableStyles(${Component.displayName || Component.name || 'Component'})`
  
  return WrappedComponent
}

/**
 * Utility to create style overrides for existing components
 */
export function createStyleOverrides(overrides: Record<string, string>) {
  return (baseClassName: string) => {
    return cn(baseClassName, ...Object.values(overrides))
  }
}
