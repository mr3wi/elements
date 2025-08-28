// Copyright © 2025 Ory Corp
// SPDX-License-Identifier: Apache-2.0

import { cva, VariantProps } from "class-variance-authority"

/**
 * Enhanced Component Style Variants using cva
 * 
 * This module defines comprehensive style variants for all Ory Elements components,
 * making them fully customizable while maintaining consistent behavior.
 */

// Button variants with full customization
export const buttonVariants = cva(
  [
    // Base styles
    "relative inline-flex items-center justify-center gap-2 font-medium",
    "rounded-[var(--border-radius-base)] border border-solid",
    "transition-all duration-[var(--duration-normal)] ease-[var(--easing-easeInOut)]",
    "focus:ring-2 focus:ring-offset-2 focus:outline-none",
    "disabled:cursor-not-allowed disabled:opacity-50",
    // Custom properties for full control
    "text-[var(--button-text-color)]",
    "bg-[var(--button-bg-color)]", 
    "border-[var(--button-border-color)]",
    "shadow-[var(--button-shadow)]",
    "hover:text-[var(--button-text-color-hover)]",
    "hover:bg-[var(--button-bg-color-hover)]",
    "hover:border-[var(--button-border-color-hover)]",
    "hover:shadow-[var(--button-shadow-hover)]",
    "focus:ring-[var(--button-focus-ring-color)]"
  ],
  {
    variants: {
      intent: {
        primary: [
          "[--button-text-color:var(--color-foreground-inverted)]",
          "[--button-bg-color:var(--color-primary-500)]",
          "[--button-border-color:var(--color-primary-500)]",
          "[--button-shadow:var(--shadow-sm)]",
          "[--button-text-color-hover:var(--color-foreground-inverted)]",
          "[--button-bg-color-hover:var(--color-primary-600)]",
          "[--button-border-color-hover:var(--color-primary-600)]",
          "[--button-shadow-hover:var(--shadow-md)]",
          "[--button-focus-ring-color:var(--color-primary-200)]"
        ],
        secondary: [
          "[--button-text-color:var(--color-foreground-primary)]",
          "[--button-bg-color:var(--color-background-primary)]",
          "[--button-border-color:var(--color-border-default)]",
          "[--button-shadow:var(--shadow-sm)]",
          "[--button-text-color-hover:var(--color-foreground-primary)]",
          "[--button-bg-color-hover:var(--color-background-secondary)]",
          "[--button-border-color-hover:var(--color-border-hover)]",
          "[--button-shadow-hover:var(--shadow-md)]",
          "[--button-focus-ring-color:var(--color-primary-200)]"
        ],
        tertiary: [
          "[--button-text-color:var(--color-foreground-secondary)]",
          "[--button-bg-color:transparent]",
          "[--button-border-color:transparent]",
          "[--button-shadow:none]",
          "[--button-text-color-hover:var(--color-primary-600)]",
          "[--button-bg-color-hover:var(--color-background-secondary)]",
          "[--button-border-color-hover:transparent]",
          "[--button-shadow-hover:none]",
          "[--button-focus-ring-color:var(--color-primary-200)]"
        ],
        danger: [
          "[--button-text-color:var(--color-foreground-inverted)]",
          "[--button-bg-color:var(--color-danger-500)]",
          "[--button-border-color:var(--color-danger-500)]",
          "[--button-shadow:var(--shadow-sm)]",
          "[--button-text-color-hover:var(--color-foreground-inverted)]",
          "[--button-bg-color-hover:var(--color-danger-600)]", 
          "[--button-border-color-hover:var(--color-danger-600)]",
          "[--button-shadow-hover:var(--shadow-md)]",
          "[--button-focus-ring-color:var(--color-danger-200)]"
        ],
        success: [
          "[--button-text-color:var(--color-foreground-inverted)]",
          "[--button-bg-color:var(--color-success-500)]",
          "[--button-border-color:var(--color-success-500)]",
          "[--button-shadow:var(--shadow-sm)]",
          "[--button-text-color-hover:var(--color-foreground-inverted)]",
          "[--button-bg-color-hover:var(--color-success-600)]",
          "[--button-border-color-hover:var(--color-success-600)]",
          "[--button-shadow-hover:var(--shadow-md)]",
          "[--button-focus-ring-color:var(--color-success-200)]"
        ]
      },
      size: {
        xs: [
          "px-[var(--spacing-2)] py-[var(--spacing-1)]",
          "text-[var(--font-size-xs)]",
          "min-h-[var(--spacing-6)]"
        ],
        sm: [
          "px-[var(--spacing-3)] py-[var(--spacing-1-5)]",
          "text-[var(--font-size-sm)]",
          "min-h-[var(--spacing-8)]"
        ],
        md: [
          "px-[var(--spacing-4)] py-[var(--spacing-2)]",
          "text-[var(--font-size-base)]",
          "min-h-[var(--spacing-10)]"
        ],
        lg: [
          "px-[var(--spacing-6)] py-[var(--spacing-3)]",
          "text-[var(--font-size-lg)]",
          "min-h-[var(--spacing-12)]"
        ],
        xl: [
          "px-[var(--spacing-8)] py-[var(--spacing-4)]",
          "text-[var(--font-size-xl)]",
          "min-h-[var(--spacing-14)]"
        ]
      },
      fullWidth: {
        true: "w-full",
        false: "w-auto"
      },
      loading: {
        true: [
          "cursor-wait",
          "relative",
          "overflow-hidden",
          "before:absolute before:inset-0 before:bg-[var(--button-bg-color)] before:opacity-80"
        ],
        false: ""
      }
    },
    compoundVariants: [
      // Loading state overrides for different intents
      {
        intent: "primary",
        loading: true,
        class: "text-[var(--color-foreground-inverted)]"
      },
      {
        intent: "secondary", 
        loading: true,
        class: "text-[var(--color-foreground-primary)]"
      }
    ],
    defaultVariants: {
      intent: "primary",
      size: "md",
      fullWidth: false,
      loading: false
    }
  }
)

// Input variants with full customization
export const inputVariants = cva(
  [
    // Base styles
    "w-full rounded-[var(--border-radius-base)]",
    "border border-solid",
    "transition-all duration-[var(--duration-normal)] ease-[var(--easing-easeInOut)]",
    "focus:ring-2 focus:ring-offset-1 focus:outline-none",
    "disabled:cursor-not-allowed disabled:opacity-50",
    // Custom properties for full control
    "text-[var(--input-text-color)]",
    "bg-[var(--input-bg-color)]",
    "border-[var(--input-border-color)]",
    "placeholder:text-[var(--input-placeholder-color)]",
    "focus:text-[var(--input-text-color-focus)]",
    "focus:bg-[var(--input-bg-color-focus)]",
    "focus:border-[var(--input-border-color-focus)]",
    "focus:ring-[var(--input-focus-ring-color)]",
    "hover:border-[var(--input-border-color-hover)]",
    "disabled:text-[var(--input-text-color-disabled)]",
    "disabled:bg-[var(--input-bg-color-disabled)]",
    "disabled:border-[var(--input-border-color-disabled)]"
  ],
  {
    variants: {
      variant: {
        default: [
          "[--input-text-color:var(--color-foreground-primary)]",
          "[--input-bg-color:var(--color-background-primary)]",
          "[--input-border-color:var(--color-border-default)]",
          "[--input-placeholder-color:var(--color-foreground-tertiary)]",
          "[--input-text-color-focus:var(--color-foreground-primary)]",
          "[--input-bg-color-focus:var(--color-background-primary)]",
          "[--input-border-color-focus:var(--color-border-focus)]",
          "[--input-focus-ring-color:var(--color-primary-200)]",
          "[--input-border-color-hover:var(--color-border-hover)]",
          "[--input-text-color-disabled:var(--color-foreground-muted)]",
          "[--input-bg-color-disabled:var(--color-background-tertiary)]",
          "[--input-border-color-disabled:var(--color-border-disabled)]"
        ],
        filled: [
          "[--input-text-color:var(--color-foreground-primary)]",
          "[--input-bg-color:var(--color-background-secondary)]",
          "[--input-border-color:transparent]",
          "[--input-placeholder-color:var(--color-foreground-tertiary)]",
          "[--input-text-color-focus:var(--color-foreground-primary)]",
          "[--input-bg-color-focus:var(--color-background-primary)]",
          "[--input-border-color-focus:var(--color-border-focus)]",
          "[--input-focus-ring-color:var(--color-primary-200)]",
          "[--input-border-color-hover:var(--color-border-default)]",
          "[--input-text-color-disabled:var(--color-foreground-muted)]",
          "[--input-bg-color-disabled:var(--color-background-tertiary)]",
          "[--input-border-color-disabled:transparent]"
        ]
      },
      size: {
        sm: [
          "px-[var(--spacing-3)] py-[var(--spacing-1-5)]",
          "text-[var(--font-size-sm)]",
          "min-h-[var(--spacing-8)]"
        ],
        md: [
          "px-[var(--spacing-4)] py-[var(--spacing-2-5)]",
          "text-[var(--font-size-base)]",
          "min-h-[var(--spacing-10)]"
        ],
        lg: [
          "px-[var(--spacing-6)] py-[var(--spacing-3)]",
          "text-[var(--font-size-lg)]",
          "min-h-[var(--spacing-12)]"
        ]
      },
      state: {
        default: "",
        error: [
          "[--input-border-color:var(--color-border-danger)]",
          "[--input-border-color-focus:var(--color-border-danger)]",
          "[--input-focus-ring-color:var(--color-danger-200)]"
        ],
        success: [
          "[--input-border-color:var(--color-border-success)]",
          "[--input-border-color-focus:var(--color-border-success)]",
          "[--input-focus-ring-color:var(--color-success-200)]"
        ]
      }
    },
    defaultVariants: {
      variant: "default",
      size: "md",
      state: "default"
    }
  }
)

// Card variants with full customization
export const cardVariants = cva(
  [
    // Base styles
    "rounded-[var(--border-radius-lg)]",
    "border border-solid",
    "transition-all duration-[var(--duration-normal)] ease-[var(--easing-easeInOut)]",
    // Custom properties for full control
    "bg-[var(--card-bg-color)]",
    "border-[var(--card-border-color)]",
    "shadow-[var(--card-shadow)]"
  ],
  {
    variants: {
      variant: {
        default: [
          "[--card-bg-color:var(--color-background-primary)]",
          "[--card-border-color:var(--color-border-default)]",
          "[--card-shadow:var(--shadow-lg)]"
        ],
        elevated: [
          "[--card-bg-color:var(--color-background-primary)]",
          "[--card-border-color:transparent]",
          "[--card-shadow:var(--shadow-2xl)]"
        ],
        outlined: [
          "[--card-bg-color:transparent]",
          "[--card-border-color:var(--color-border-default)]",
          "[--card-shadow:none]"
        ]
      },
      padding: {
        none: "p-0",
        sm: "p-[var(--spacing-4)]",
        md: "p-[var(--spacing-6)]",
        lg: "p-[var(--spacing-8)]",
        xl: "p-[var(--spacing-12)]"
      }
    },
    defaultVariants: {
      variant: "default",
      padding: "md"
    }
  }
)

// Form section variants
export const formSectionVariants = cva(
  [
    "space-y-[var(--spacing-4)]",
    "p-[var(--spacing-6)]",
    "rounded-[var(--border-radius-lg)]",
    "border border-solid",
    "[--section-bg-color:var(--color-background-secondary)]",
    "[--section-border-color:var(--color-border-default)]",
    "bg-[var(--section-bg-color)]",
    "border-[var(--section-border-color)]"
  ],
  {
    variants: {
      variant: {
        default: "",
        highlighted: [
          "[--section-bg-color:var(--color-primary-50)]",
          "[--section-border-color:var(--color-primary-200)]"
        ],
        danger: [
          "[--section-bg-color:var(--color-danger-50)]", 
          "[--section-border-color:var(--color-danger-200)]"
        ]
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
)

// Label variants
export const labelVariants = cva(
  [
    "block font-medium",
    "text-[var(--label-text-color)]"
  ],
  {
    variants: {
      size: {
        sm: "text-[var(--font-size-sm)]",
        md: "text-[var(--font-size-base)]",
        lg: "text-[var(--font-size-lg)]"
      },
      required: {
        true: "after:ml-1 after:text-[var(--color-danger-500)] after:content-['*']",
        false: ""
      },
      variant: {
        default: "[--label-text-color:var(--color-foreground-primary)]",
        muted: "[--label-text-color:var(--color-foreground-secondary)]",
        danger: "[--label-text-color:var(--color-danger-600)]"
      }
    },
    defaultVariants: {
      size: "md",
      required: false,
      variant: "default"
    }
  }
)

// Message variants for errors, success, etc.
export const messageVariants = cva(
  [
    "rounded-[var(--border-radius-base)] p-[var(--spacing-3)]",
    "border border-solid",
    "flex items-start gap-[var(--spacing-2)]",
    "text-[var(--message-text-color)]",
    "bg-[var(--message-bg-color)]",
    "border-[var(--message-border-color)]"
  ],
  {
    variants: {
      type: {
        info: [
          "[--message-text-color:var(--color-info-700)]",
          "[--message-bg-color:var(--color-info-50)]",
          "[--message-border-color:var(--color-info-200)]"
        ],
        success: [
          "[--message-text-color:var(--color-success-700)]",
          "[--message-bg-color:var(--color-success-50)]",
          "[--message-border-color:var(--color-success-200)]"
        ],
        warning: [
          "[--message-text-color:var(--color-warning-700)]",
          "[--message-bg-color:var(--color-warning-50)]",
          "[--message-border-color:var(--color-warning-200)]"
        ],
        error: [
          "[--message-text-color:var(--color-danger-700)]",
          "[--message-bg-color:var(--color-danger-50)]",
          "[--message-border-color:var(--color-danger-200)]"
        ]
      },
      size: {
        sm: "text-[var(--font-size-sm)]",
        md: "text-[var(--font-size-base)]"
      }
    },
    defaultVariants: {
      type: "info",
      size: "md"
    }
  }
)

// Export all variant types for TypeScript
export type ButtonVariants = VariantProps<typeof buttonVariants>
export type InputVariants = VariantProps<typeof inputVariants>
export type CardVariants = VariantProps<typeof cardVariants>
export type FormSectionVariants = VariantProps<typeof formSectionVariants>
export type LabelVariants = VariantProps<typeof labelVariants>
export type MessageVariants = VariantProps<typeof messageVariants>

// Export a collection of all variants for easy import
export const styleVariants = {
  button: buttonVariants,
  input: inputVariants,
  card: cardVariants,
  formSection: formSectionVariants,
  label: labelVariants,
  message: messageVariants
}
