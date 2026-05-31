/**
 * Nexus Reusable sx Patterns
 *
 * Consistent styling patterns to be spread into MUI component sx props.
 * These patterns enforce the Nexus design system across the application.
 */

import { SxProps, Theme, alpha } from "@mui/material/styles";

// =============================================================================
// SURFACE PATTERNS
// =============================================================================

/** Standard panel with border */
export const sxPanel: SxProps<Theme> = {
  bgcolor: "background.paper",
  border: 1,
  borderColor: "divider",
  borderRadius: 2,
};

/** Elevated panel for popovers, menus */
export const sxElevatedPanel: SxProps<Theme> = {
  bgcolor: (theme) => theme.palette.grey[900],
  border: 1,
  borderColor: (theme) => theme.palette.grey[800],
  borderRadius: 2,
  boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 2px 4px -2px rgba(0, 0, 0, 0.2)",
};

/** Interactive panel with hover state */
export const sxInteractivePanel: SxProps<Theme> = {
  bgcolor: "background.paper",
  border: 1,
  borderColor: "divider",
  borderRadius: 2,
  cursor: "pointer",
  transition: "border-color 0.15s ease, background-color 0.15s ease",
  "&:hover": {
    borderColor: (theme) => theme.palette.grey[700],
    bgcolor: "action.hover",
  },
};

/** Selected panel state */
export const sxSelectedPanel: SxProps<Theme> = {
  bgcolor: "action.selected",
  border: 1,
  borderColor: "primary.main",
  borderRadius: 2,
};

// =============================================================================
// TEXT PATTERNS
// =============================================================================

/** Single-line text truncation */
export const sxTruncate: SxProps<Theme> = {
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
};

/** Multi-line text clamping */
export const sxLineClamp = (lines: number): SxProps<Theme> => ({
  overflow: "hidden",
  display: "-webkit-box",
  WebkitLineClamp: lines,
  WebkitBoxOrient: "vertical",
});

/** Monospace text for data/code */
export const sxMonospace: SxProps<Theme> = {
  fontFamily: '"Geist Mono", "JetBrains Mono", monospace',
  fontFeatureSettings: '"tnum"',
};

/** Tabular numbers for aligned data columns */
export const sxTabularNums: SxProps<Theme> = {
  fontFeatureSettings: '"tnum"',
  fontVariantNumeric: "tabular-nums",
};

// =============================================================================
// LAYOUT PATTERNS
// =============================================================================

/** Centered flex container */
export const sxFlexCenter: SxProps<Theme> = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

/** Space-between flex container */
export const sxFlexBetween: SxProps<Theme> = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
};

/** Start-aligned flex container */
export const sxFlexStart: SxProps<Theme> = {
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-start",
};

/** End-aligned flex container */
export const sxFlexEnd: SxProps<Theme> = {
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",
};

/** Vertical stack with configurable gap */
export const sxStack = (gap: number = 2): SxProps<Theme> => ({
  display: "flex",
  flexDirection: "column",
  gap,
});

/** Horizontal row with configurable gap */
export const sxRow = (gap: number = 2): SxProps<Theme> => ({
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  gap,
});

/** Full-height container */
export const sxFullHeight: SxProps<Theme> = {
  height: "100%",
  minHeight: 0,
};

/** Scrollable container */
export const sxScrollable: SxProps<Theme> = {
  overflow: "auto",
  minHeight: 0,
};

// =============================================================================
// STATUS PATTERNS
// =============================================================================

/** Status indicator dot */
export const sxStatusDot = (color: string): SxProps<Theme> => ({
  width: 8,
  height: 8,
  borderRadius: "50%",
  bgcolor: color,
  boxShadow: `0 0 0 2px ${alpha(color, 0.2)}`,
  flexShrink: 0,
});

/** Small status dot */
export const sxStatusDotSm = (color: string): SxProps<Theme> => ({
  width: 6,
  height: 6,
  borderRadius: "50%",
  bgcolor: color,
  flexShrink: 0,
});

/** Status badge (pill-shaped label) */
export const sxStatusBadge = (color: string): SxProps<Theme> => ({
  px: 1,
  py: 0.25,
  borderRadius: 0.5,
  bgcolor: alpha(color, 0.12),
  color: color,
  fontSize: "0.6875rem",
  fontWeight: 600,
  lineHeight: 1.4,
  display: "inline-flex",
  alignItems: "center",
});

/** Pulsing animation for live status */
export const sxPulse: SxProps<Theme> = {
  animation: "pulse 2s ease-in-out infinite",
  "@keyframes pulse": {
    "0%, 100%": { opacity: 1 },
    "50%": { opacity: 0.5 },
  },
};

// =============================================================================
// INTERACTIVE PATTERNS
// =============================================================================

/** Clickable element styling */
export const sxClickable: SxProps<Theme> = {
  cursor: "pointer",
  userSelect: "none",
  transition: "background-color 0.15s ease",
  "&:hover": {
    bgcolor: "action.hover",
  },
  "&:active": {
    bgcolor: "action.selected",
  },
};

/** Focus ring for keyboard navigation */
export const sxFocusRing: SxProps<Theme> = {
  outline: "none",
  "&:focus-visible": {
    boxShadow: (theme) => `0 0 0 2px ${theme.palette.primary.main}`,
  },
};

/** Disabled state */
export const sxDisabled: SxProps<Theme> = {
  opacity: 0.5,
  pointerEvents: "none",
  cursor: "not-allowed",
};

// =============================================================================
// DATA DISPLAY PATTERNS
// =============================================================================

/** Metric value display */
export const sxMetricValue: SxProps<Theme> = {
  fontSize: "1.75rem",
  fontWeight: 600,
  lineHeight: 1.1,
  fontFeatureSettings: '"tnum"',
  letterSpacing: "-0.02em",
};

/** Metric label */
export const sxMetricLabel: SxProps<Theme> = {
  fontSize: "0.6875rem",
  fontWeight: 500,
  lineHeight: 1.4,
  textTransform: "uppercase",
  letterSpacing: "0.04em",
  color: "text.secondary",
};

/** Change indicator (positive/negative) */
export const sxChangeIndicator = (positive: boolean): SxProps<Theme> => ({
  color: positive ? "success.main" : "error.main",
  display: "inline-flex",
  alignItems: "center",
  gap: 0.5,
  fontSize: "0.75rem",
  fontWeight: 600,
});

/** Data table row */
export const sxTableRow: SxProps<Theme> = {
  "&:hover": {
    bgcolor: "action.hover",
  },
  "& td": {
    borderBottom: 1,
    borderColor: "divider",
  },
};

/** Data table header */
export const sxTableHeader: SxProps<Theme> = {
  "& th": {
    fontSize: "0.6875rem",
    fontWeight: 600,
    textTransform: "uppercase",
    letterSpacing: "0.05em",
    color: "text.secondary",
    bgcolor: "background.default",
    borderBottom: 1,
    borderColor: "divider",
  },
};

// =============================================================================
// AGENT/AI PATTERNS
// =============================================================================

/** AI/Agent accent styling */
export const sxAgentAccent: SxProps<Theme> = {
  bgcolor: (theme) => alpha(theme.palette.secondary.main, 0.12),
  borderColor: "secondary.main",
  color: "secondary.main",
};

/** Agent activity indicator */
export const sxAgentIndicator: SxProps<Theme> = {
  width: 8,
  height: 8,
  borderRadius: "50%",
  bgcolor: "secondary.main",
  animation: "agent-pulse 1.5s ease-in-out infinite",
  "@keyframes agent-pulse": {
    "0%, 100%": { 
      opacity: 1,
      transform: "scale(1)",
    },
    "50%": { 
      opacity: 0.6,
      transform: "scale(1.1)",
    },
  },
};

/** Confidence indicator */
export const sxConfidenceBar = (confidence: number): SxProps<Theme> => ({
  height: 4,
  borderRadius: 2,
  bgcolor: "divider",
  position: "relative",
  overflow: "hidden",
  "&::after": {
    content: '""',
    position: "absolute",
    left: 0,
    top: 0,
    height: "100%",
    width: `${confidence * 100}%`,
    bgcolor: confidence >= 0.9 
      ? "success.main" 
      : confidence >= 0.6 
        ? "warning.main" 
        : "error.main",
    borderRadius: 2,
  },
});

// =============================================================================
// RESPONSIVE PATTERNS
// =============================================================================

/** Hide on mobile */
export const sxHideMobile: SxProps<Theme> = {
  display: { xs: "none", sm: "flex" },
};

/** Show only on mobile */
export const sxShowMobile: SxProps<Theme> = {
  display: { xs: "flex", sm: "none" },
};

/** Responsive padding */
export const sxResponsivePadding: SxProps<Theme> = {
  p: { xs: 2, sm: 3, md: 4 },
};

// =============================================================================
// UTILITY FUNCTIONS
// =============================================================================

/**
 * Merge multiple sx props safely
 */
export function mergeSx(...sxProps: (SxProps<Theme> | undefined)[]): SxProps<Theme> {
  return sxProps.filter(Boolean).reduce((acc, sx) => {
    if (Array.isArray(sx)) {
      return [...(Array.isArray(acc) ? acc : [acc]), ...sx];
    }
    return [...(Array.isArray(acc) ? acc : [acc]), sx];
  }, [] as SxProps<Theme>);
}
