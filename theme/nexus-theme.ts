"use client";

import { createTheme, alpha } from "@mui/material/styles";

/**
 * Nexus Design System - MUI Theme
 *
 * This theme implements the Nexus semantic design system for operational
 * trading, investment, and governance workflows.
 *
 * Key principles:
 * - Dark mode native (no light mode)
 * - Semantic color tokens (not decorative)
 * - Operational calm aesthetic
 * - Information-dense but clear
 * - AI/Agent-aware (teal accent)
 *
 * @see NEXUS_SEMANTIC_DESIGN_SYSTEM.md for full documentation
 */

// Nexus Design System Color Palette
const colors = {
  // Base backgrounds (darkest to lightest)
  background: {
    default: "#0a0a0c", // App background
    paper: "#111114", // Card/panel background
    elevated: "#18181b", // Popover/modal background
    hover: "#1f1f23", // Hover states
  },

  // Borders
  border: {
    subtle: "#27272a", // Default borders
    medium: "#3f3f46", // Emphasized borders
    strong: "#52525b", // High contrast borders
  },

  // Text
  text: {
    primary: "#fafafa", // Primary text
    secondary: "#a1a1aa", // Secondary/muted text
    tertiary: "#71717a", // Disabled/hint text
  },

  // Semantic colors
  primary: {
    main: "#3b82f6", // Primary blue
    light: "#60a5fa",
    dark: "#2563eb",
    contrastText: "#ffffff",
  },

  // AI/Agent accent (teal)
  agent: {
    main: "#14b8a6",
    light: "#2dd4bf",
    dark: "#0d9488",
    contrastText: "#ffffff",
  },

  // Status colors
  success: {
    main: "#22c55e",
    light: "#4ade80",
    dark: "#16a34a",
    contrastText: "#ffffff",
  },

  warning: {
    main: "#f59e0b",
    light: "#fbbf24",
    dark: "#d97706",
    contrastText: "#000000",
  },

  error: {
    main: "#ef4444",
    light: "#f87171",
    dark: "#dc2626",
    contrastText: "#ffffff",
  },

  info: {
    main: "#3b82f6",
    light: "#60a5fa",
    dark: "#2563eb",
    contrastText: "#ffffff",
  },
};

export const nexusTheme = createTheme({
  palette: {
    mode: "dark",
    background: colors.background,
    primary: colors.primary,
    secondary: colors.agent,
    success: colors.success,
    warning: colors.warning,
    error: colors.error,
    info: colors.info,
    text: colors.text,
    divider: colors.border.subtle,
  },

  typography: {
    fontFamily: '"Geist", "Inter", -apple-system, BlinkMacSystemFont, sans-serif',
    fontSize: 14,

    h1: {
      fontSize: "2rem",
      fontWeight: 600,
      lineHeight: 1.2,
      letterSpacing: "-0.025em",
    },
    h2: {
      fontSize: "1.5rem",
      fontWeight: 600,
      lineHeight: 1.25,
      letterSpacing: "-0.02em",
    },
    h3: {
      fontSize: "1.25rem",
      fontWeight: 600,
      lineHeight: 1.3,
      letterSpacing: "-0.015em",
    },
    h4: {
      fontSize: "1.125rem",
      fontWeight: 600,
      lineHeight: 1.35,
    },
    h5: {
      fontSize: "1rem",
      fontWeight: 600,
      lineHeight: 1.4,
    },
    h6: {
      fontSize: "0.875rem",
      fontWeight: 600,
      lineHeight: 1.4,
    },
    subtitle1: {
      fontSize: "0.875rem",
      fontWeight: 500,
      lineHeight: 1.5,
      color: colors.text.secondary,
    },
    subtitle2: {
      fontSize: "0.75rem",
      fontWeight: 500,
      lineHeight: 1.5,
      color: colors.text.secondary,
    },
    body1: {
      fontSize: "0.875rem",
      lineHeight: 1.5,
    },
    body2: {
      fontSize: "0.75rem",
      lineHeight: 1.5,
      color: colors.text.secondary,
    },
    caption: {
      fontSize: "0.6875rem",
      lineHeight: 1.4,
      color: colors.text.tertiary,
    },
    overline: {
      fontSize: "0.6875rem",
      fontWeight: 600,
      lineHeight: 1.4,
      letterSpacing: "0.05em",
      textTransform: "uppercase",
      color: colors.text.tertiary,
    },
    button: {
      fontSize: "0.8125rem",
      fontWeight: 500,
      textTransform: "none",
    },
  },

  shape: {
    borderRadius: 8,
  },

  spacing: 4, // 4px base unit

  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: colors.background.default,
          color: colors.text.primary,
          scrollbarWidth: "thin",
          scrollbarColor: `${colors.border.medium} transparent`,
          "&::-webkit-scrollbar": {
            width: 8,
            height: 8,
          },
          "&::-webkit-scrollbar-track": {
            background: "transparent",
          },
          "&::-webkit-scrollbar-thumb": {
            backgroundColor: colors.border.medium,
            borderRadius: 4,
            "&:hover": {
              backgroundColor: colors.border.strong,
            },
          },
        },
      },
    },

    MuiPaper: {
      defaultProps: {
        elevation: 0,
      },
      styleOverrides: {
        root: {
          backgroundImage: "none",
          backgroundColor: colors.background.paper,
          border: `1px solid ${colors.border.subtle}`,
        },
        elevation1: {
          backgroundColor: colors.background.paper,
        },
        elevation2: {
          backgroundColor: colors.background.elevated,
        },
      },
    },

    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: colors.background.paper,
          border: `1px solid ${colors.border.subtle}`,
          "&:hover": {
            borderColor: colors.border.medium,
          },
        },
      },
    },

    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: 6,
          padding: "6px 12px",
          fontWeight: 500,
        },
        contained: {
          "&:hover": {
            boxShadow: "none",
          },
        },
        outlined: {
          borderColor: colors.border.medium,
          "&:hover": {
            borderColor: colors.border.strong,
            backgroundColor: alpha(colors.text.primary, 0.04),
          },
        },
        text: {
          "&:hover": {
            backgroundColor: alpha(colors.text.primary, 0.04),
          },
        },
        sizeSmall: {
          padding: "4px 8px",
          fontSize: "0.75rem",
        },
      },
    },

    MuiIconButton: {
      styleOverrides: {
        root: {
          borderRadius: 6,
          "&:hover": {
            backgroundColor: alpha(colors.text.primary, 0.08),
          },
        },
        sizeSmall: {
          padding: 4,
        },
      },
    },

    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: colors.background.paper,
          borderRight: `1px solid ${colors.border.subtle}`,
        },
      },
    },

    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: colors.background.paper,
          borderBottom: `1px solid ${colors.border.subtle}`,
          boxShadow: "none",
        },
      },
    },

    MuiToolbar: {
      styleOverrides: {
        root: {
          minHeight: "48px !important",
          paddingLeft: "12px !important",
          paddingRight: "12px !important",
        },
      },
    },

    MuiTabs: {
      styleOverrides: {
        root: {
          minHeight: 36,
        },
        indicator: {
          height: 2,
          backgroundColor: colors.primary.main,
        },
      },
    },

    MuiTab: {
      styleOverrides: {
        root: {
          minHeight: 36,
          padding: "6px 12px",
          fontSize: "0.8125rem",
          fontWeight: 500,
          textTransform: "none",
          color: colors.text.secondary,
          "&.Mui-selected": {
            color: colors.text.primary,
          },
        },
      },
    },

    MuiListItemButton: {
      styleOverrides: {
        root: {
          borderRadius: 6,
          padding: "6px 8px",
          "&:hover": {
            backgroundColor: alpha(colors.text.primary, 0.04),
          },
          "&.Mui-selected": {
            backgroundColor: alpha(colors.primary.main, 0.12),
            "&:hover": {
              backgroundColor: alpha(colors.primary.main, 0.16),
            },
          },
        },
      },
    },

    MuiListItemIcon: {
      styleOverrides: {
        root: {
          minWidth: 32,
          color: colors.text.secondary,
        },
      },
    },

    MuiListItemText: {
      styleOverrides: {
        primary: {
          fontSize: "0.8125rem",
          fontWeight: 500,
        },
        secondary: {
          fontSize: "0.75rem",
        },
      },
    },

    MuiChip: {
      styleOverrides: {
        root: {
          height: 22,
          fontSize: "0.6875rem",
          fontWeight: 500,
          borderRadius: 4,
        },
        sizeSmall: {
          height: 18,
          fontSize: "0.625rem",
        },
        filled: {
          backgroundColor: alpha(colors.text.primary, 0.08),
        },
        outlined: {
          borderColor: colors.border.medium,
        },
      },
    },

    MuiBadge: {
      styleOverrides: {
        badge: {
          fontSize: "0.625rem",
          fontWeight: 600,
          minWidth: 16,
          height: 16,
          padding: "0 4px",
        },
      },
    },

    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          backgroundColor: colors.background.elevated,
          border: `1px solid ${colors.border.medium}`,
          fontSize: "0.75rem",
          padding: "6px 10px",
        },
      },
    },

    MuiDialog: {
      styleOverrides: {
        paper: {
          backgroundColor: colors.background.elevated,
          border: `1px solid ${colors.border.medium}`,
        },
      },
    },

    MuiMenu: {
      styleOverrides: {
        paper: {
          backgroundColor: colors.background.elevated,
          border: `1px solid ${colors.border.medium}`,
        },
      },
    },

    MuiMenuItem: {
      styleOverrides: {
        root: {
          fontSize: "0.8125rem",
          padding: "8px 12px",
          "&:hover": {
            backgroundColor: alpha(colors.text.primary, 0.04),
          },
        },
      },
    },

    MuiDivider: {
      styleOverrides: {
        root: {
          borderColor: colors.border.subtle,
        },
      },
    },

    MuiInputBase: {
      styleOverrides: {
        root: {
          fontSize: "0.875rem",
        },
      },
    },

    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 6,
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: colors.border.medium,
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: colors.primary.main,
            borderWidth: 1,
          },
        },
        notchedOutline: {
          borderColor: colors.border.subtle,
        },
        input: {
          padding: "8px 12px",
        },
        inputSizeSmall: {
          padding: "6px 10px",
        },
      },
    },

    MuiTextField: {
      defaultProps: {
        size: "small",
      },
    },

    MuiAutocomplete: {
      styleOverrides: {
        paper: {
          backgroundColor: colors.background.elevated,
          border: `1px solid ${colors.border.medium}`,
        },
        listbox: {
          padding: 4,
        },
        option: {
          borderRadius: 4,
          margin: "2px 4px",
          padding: "8px 12px !important",
          "&:hover": {
            backgroundColor: alpha(colors.text.primary, 0.04),
          },
          '&[aria-selected="true"]': {
            backgroundColor: alpha(colors.primary.main, 0.12),
          },
        },
      },
    },

    MuiLinearProgress: {
      styleOverrides: {
        root: {
          height: 4,
          borderRadius: 2,
          backgroundColor: colors.border.subtle,
        },
      },
    },

    MuiCircularProgress: {
      styleOverrides: {
        root: {
          color: colors.primary.main,
        },
      },
    },

    MuiSkeleton: {
      styleOverrides: {
        root: {
          backgroundColor: colors.border.subtle,
        },
      },
    },

    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: 6,
          padding: "8px 12px",
        },
        standardSuccess: {
          backgroundColor: alpha(colors.success.main, 0.12),
          color: colors.success.light,
        },
        standardWarning: {
          backgroundColor: alpha(colors.warning.main, 0.12),
          color: colors.warning.light,
        },
        standardError: {
          backgroundColor: alpha(colors.error.main, 0.12),
          color: colors.error.light,
        },
        standardInfo: {
          backgroundColor: alpha(colors.info.main, 0.12),
          color: colors.info.light,
        },
      },
    },

    MuiSwitch: {
      styleOverrides: {
        root: {
          width: 36,
          height: 20,
          padding: 0,
        },
        switchBase: {
          padding: 2,
          "&.Mui-checked": {
            transform: "translateX(16px)",
            "& + .MuiSwitch-track": {
              backgroundColor: colors.primary.main,
              opacity: 1,
            },
          },
        },
        thumb: {
          width: 16,
          height: 16,
          boxShadow: "none",
        },
        track: {
          borderRadius: 10,
          backgroundColor: colors.border.strong,
          opacity: 1,
        },
      },
    },
  },
});

// Export colors for direct access when needed
export const nexusColors = colors;

// Export semantic color utilities
export const getStatusColor = (status: "healthy" | "degraded" | "critical" | "offline") => {
  const map = {
    healthy: colors.success.main,
    degraded: colors.warning.main,
    critical: colors.error.main,
    offline: colors.text.tertiary,
  };
  return map[status];
};

export const getFinancialColor = (value: number) => {
  if (value > 0) return colors.success.main;
  if (value < 0) return colors.error.main;
  return colors.text.secondary;
};

export const getConfidenceColor = (confidence: number) => {
  if (confidence >= 0.9) return colors.success.main;
  if (confidence >= 0.6) return colors.warning.main;
  return colors.error.main;
};
