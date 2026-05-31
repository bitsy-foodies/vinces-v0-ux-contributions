# Nexus Semantic Design System

> A comprehensive operational UX design system for AI-native trading, investing, governance, and operational workflows.

---

## Table of Contents

1. [Design Philosophy](#1-design-philosophy)
2. [Semantic Token Architecture](#2-semantic-token-architecture)
3. [Material UI Theme Strategy](#3-material-ui-theme-strategy)
4. [Surface & Elevation Hierarchy](#4-surface--elevation-hierarchy)
5. [Typography System](#5-typography-system)
6. [Density & Spacing System](#6-density--spacing-system)
7. [Operational Severity Semantics](#7-operational-severity-semantics)
8. [AI / Agent UX Language](#8-ai--agent-ux-language)
9. [Reusable Workspace Primitives](#9-reusable-workspace-primitives)
10. [Anti-Patterns](#10-anti-patterns)

---

## 1. Design Philosophy

### 1.1 Operational UX Principles

Nexus is designed for **operational professionals** who spend 8+ hours daily making high-stakes decisions. The UX must support sustained focus, rapid comprehension, and confident action.

#### Core Tenets

| Principle | Description | Implementation |
|-----------|-------------|----------------|
| **Operational Calm** | The interface should feel stable and trustworthy under pressure | Muted color palette, subtle transitions, no jarring animations |
| **Information Density** | Maximize useful data per screen without clutter | Compact typography, efficient spacing, progressive disclosure |
| **Semantic Clarity** | Every visual element communicates meaning | Status colors map to operational states, not decoration |
| **Keyboard-First** | Power users navigate without a mouse | Global shortcuts, command palette, focus management |
| **Temporal Awareness** | Users always know "when" — market state, data freshness, session time | Persistent status indicators, timestamps, staleness warnings |

#### Operational vs Consumer Aesthetics

| Consumer Apps | Nexus Operational Apps |
|---------------|------------------------|
| Large touch targets | Precise click targets |
| Generous whitespace | Efficient density |
| Bright, engaging colors | Muted, semantic colors |
| Playful animations | Purposeful micro-interactions |
| Card-heavy layouts | Panel-based workspaces |
| Mobile-first | Desktop-optimized |

### 1.2 Information Hierarchy Philosophy

Information is organized by **operational urgency**, not visual appeal:

```
Level 1: CRITICAL ACTION REQUIRED
         └─ Blocks workflow, requires immediate attention
         └─ Uses: Error surfaces, blocking dialogs, alert banners

Level 2: ACTIVE CONTEXT
         └─ Current task, live data, selected entity
         └─ Uses: Main workspace panel, active tab, selected row

Level 3: SUPPORTING CONTEXT
         └─ Related information, secondary metrics
         └─ Uses: Side panels, supplementary cards, metadata

Level 4: AMBIENT INFORMATION
         └─ Background status, historical data, navigation
         └─ Uses: Sidebar, footer status, collapsed panels
```

### 1.3 AI-Human Collaboration Philosophy

AI agents in Nexus are **colleagues, not tools**. The UX reflects this through:

- **Presence Indicators**: Agents have visible "working" states
- **Transparent Reasoning**: AI decisions show confidence and rationale
- **Graceful Handoffs**: Clear escalation paths from agent to human
- **Collaborative Review**: Humans approve, modify, or reject agent work
- **Attribution**: Every AI-generated artifact is labeled

#### Autonomy Spectrum

```
FULLY AUTOMATED ──────────────────────────────── FULLY MANUAL

  [Background]    [Supervised]    [Collaborative]    [Assisted]    [Manual]
       │               │                │                │             │
  No human        Human notified   Human reviews    Human leads    No AI
  intervention    after action     before action    with AI help   involvement
```

### 1.4 Workstation Ergonomics

Nexus assumes a **professional workstation environment**:

- **Display**: 1920x1080 minimum, optimized for 2560x1440+
- **Input**: Mouse + keyboard, with keyboard-heavy workflows
- **Duration**: 4-8 hour sessions with minimal eye strain
- **Multi-tasking**: Users switch between platforms and contexts rapidly

#### Ergonomic Guidelines

- Minimum text size: 11px (except metadata/timestamps)
- Maximum line length: 80 characters for prose
- Contrast ratio: 4.5:1 minimum for body text
- Focus indicators: Always visible, never just color-based

### 1.5 Density Philosophy

Nexus supports three density modes to match workflow intensity:

| Mode | Use Case | Line Height | Spacing Scale |
|------|----------|-------------|---------------|
| **Compact** | Active trading, rapid scanning | 1.3 | 75% base |
| **Standard** | General operations, analysis | 1.5 | 100% base |
| **Comfortable** | Review, investigation, reading | 1.6 | 125% base |

### 1.6 Dark Mode Philosophy

Nexus is **dark-mode native**. Light mode is not planned.

#### Rationale

- Reduces eye strain during long sessions
- Better for low-light trading environments
- Higher contrast for data visualization
- Industry standard for financial terminals
- Improved focus on content over chrome

#### Implementation Rules

- Never use pure black (#000000) — causes "halation"
- Backgrounds use subtle warm undertones to reduce harshness
- Text uses off-white (#fafafa) for readability
- Color semantics remain consistent (green=positive, red=negative)

---

## 2. Semantic Token Architecture

Tokens are organized by **operational meaning**, not visual property. This ensures consistency across platforms and enables theming without breaking semantics.

### 2.1 Operational Status Tokens

```typescript
export const operationalStatus = {
  // System health
  healthy: {
    meaning: "All systems nominal, no action required",
    usage: "System status indicators, health dashboards",
  },
  degraded: {
    meaning: "Partial functionality, monitoring required",
    usage: "Service status, data quality warnings",
  },
  unavailable: {
    meaning: "System or feature is offline",
    usage: "Service outages, disabled features",
  },

  // Process states
  active: {
    meaning: "Currently processing or in progress",
    usage: "Running jobs, active sessions, live data",
  },
  idle: {
    meaning: "Ready but not currently active",
    usage: "Standby states, paused processes",
  },
  completed: {
    meaning: "Process finished successfully",
    usage: "Completed tasks, settled transactions",
  },
  failed: {
    meaning: "Process encountered an error",
    usage: "Failed jobs, rejected transactions",
  },
} as const;
```

### 2.2 Risk State Tokens

```typescript
export const riskStates = {
  // Exposure levels
  withinLimits: {
    meaning: "All risk metrics within acceptable bounds",
    usage: "Portfolio risk, position sizing",
  },
  approachingLimit: {
    meaning: "Risk metrics nearing threshold (80-100%)",
    usage: "Warning states for risk dashboards",
  },
  limitBreached: {
    meaning: "Risk threshold exceeded",
    usage: "Critical alerts, position warnings",
  },
  
  // Volatility states
  lowVolatility: {
    meaning: "Market or asset in calm period",
    usage: "Market condition indicators",
  },
  elevatedVolatility: {
    meaning: "Above-normal price movement",
    usage: "Caution indicators, trading alerts",
  },
  extremeVolatility: {
    meaning: "Crisis-level market movement",
    usage: "Emergency indicators, circuit breakers",
  },
} as const;
```

### 2.3 Workflow State Tokens

```typescript
export const workflowStates = {
  // Lifecycle stages
  draft: {
    meaning: "Work in progress, not submitted",
    usage: "Unsaved changes, draft documents",
  },
  pendingSubmission: {
    meaning: "Ready to submit, awaiting action",
    usage: "Queue items, staged changes",
  },
  submitted: {
    meaning: "Sent for processing or review",
    usage: "Submitted orders, pending requests",
  },
  inReview: {
    meaning: "Under human or system review",
    usage: "Approval queues, audit items",
  },
  approved: {
    meaning: "Passed review, ready to execute",
    usage: "Approved orders, validated plans",
  },
  rejected: {
    meaning: "Failed review, requires revision",
    usage: "Rejected submissions, failed validations",
  },
  executed: {
    meaning: "Action has been carried out",
    usage: "Filled orders, completed transfers",
  },
  cancelled: {
    meaning: "Workflow terminated before completion",
    usage: "Cancelled orders, aborted processes",
  },
} as const;
```

### 2.4 Governance State Tokens

```typescript
export const governanceStates = {
  // Approval states
  preApproval: {
    meaning: "Requires approval before proceeding",
    usage: "Governance gates, compliance checks",
  },
  pendingApproval: {
    meaning: "Awaiting human decision",
    usage: "Approval queues, escalated items",
  },
  conditionallyApproved: {
    meaning: "Approved with caveats or limits",
    usage: "Partial approvals, time-limited authorizations",
  },
  fullyApproved: {
    meaning: "Unconditional approval granted",
    usage: "Final approvals, cleared items",
  },
  
  // Compliance states
  compliant: {
    meaning: "Meets all regulatory requirements",
    usage: "Compliance dashboards, audit status",
  },
  underReview: {
    meaning: "Compliance status being evaluated",
    usage: "Pending audits, investigation states",
  },
  nonCompliant: {
    meaning: "Violation detected, remediation required",
    usage: "Compliance alerts, violation notices",
  },
  exempted: {
    meaning: "Requirement waived with documentation",
    usage: "Exception tracking, waiver management",
  },
} as const;
```

### 2.5 AI/Agent State Tokens

```typescript
export const agentStates = {
  // Activity states
  dormant: {
    meaning: "Agent exists but is not active",
    usage: "Inactive agent listings",
  },
  initializing: {
    meaning: "Agent is starting up or loading context",
    usage: "Startup sequences, context loading",
  },
  observing: {
    meaning: "Agent is monitoring but not acting",
    usage: "Passive monitoring, data collection",
  },
  analyzing: {
    meaning: "Agent is processing data or reasoning",
    usage: "Active computation, decision-making",
  },
  executing: {
    meaning: "Agent is taking action",
    usage: "Active operations, task execution",
  },
  
  // Collaboration states
  awaitingInput: {
    meaning: "Agent needs human guidance",
    usage: "Clarification requests, ambiguity resolution",
  },
  awaitingApproval: {
    meaning: "Agent has recommendation pending human review",
    usage: "Approval queues, review requests",
  },
  escalated: {
    meaning: "Agent has flagged for human intervention",
    usage: "Exception handling, confidence thresholds",
  },
  
  // Confidence states
  highConfidence: {
    meaning: "Agent is certain of recommendation (>90%)",
    usage: "Strong recommendations, automated actions",
  },
  moderateConfidence: {
    meaning: "Agent has reasonable certainty (60-90%)",
    usage: "Suggestions requiring verification",
  },
  lowConfidence: {
    meaning: "Agent is uncertain (<60%)",
    usage: "Tentative suggestions, human guidance needed",
  },
} as const;
```

### 2.6 Market/Session State Tokens

```typescript
export const marketStates = {
  // Session states
  preMarket: {
    meaning: "Before regular trading hours",
    usage: "Session indicators, trading availability",
  },
  marketOpen: {
    meaning: "Regular trading session active",
    usage: "Live trading indicators",
  },
  marketClosed: {
    meaning: "After regular trading hours",
    usage: "Post-market indicators",
  },
  holiday: {
    meaning: "Market closed for holiday",
    usage: "Calendar indicators, trading disabled",
  },
  
  // Data freshness
  realtime: {
    meaning: "Data is live (< 1 second delay)",
    usage: "Live price feeds, streaming data",
  },
  delayed: {
    meaning: "Data has known delay (15-20 min typical)",
    usage: "Delayed quotes, batch updates",
  },
  stale: {
    meaning: "Data may be outdated (> expected refresh)",
    usage: "Warning indicators, refresh prompts",
  },
  historical: {
    meaning: "Data is from a past point in time",
    usage: "Historical views, backtesting",
  },
} as const;
```

### 2.7 Intelligence State Tokens

```typescript
export const intelligenceStates = {
  // Signal strength
  strongSignal: {
    meaning: "High-conviction insight",
    usage: "Priority recommendations, key findings",
  },
  moderateSignal: {
    meaning: "Noteworthy but not definitive",
    usage: "Watch items, emerging patterns",
  },
  weakSignal: {
    meaning: "Early or tentative indication",
    usage: "Background monitoring, hypothesis generation",
  },
  
  // Novelty
  breaking: {
    meaning: "New information, first occurrence",
    usage: "News alerts, event detection",
  },
  developing: {
    meaning: "Ongoing situation with updates",
    usage: "Continuing coverage, trend tracking",
  },
  established: {
    meaning: "Known information, context refresh",
    usage: "Background context, reference material",
  },
} as const;
```

### 2.8 Alert Severity Tokens

```typescript
export const alertSeverity = {
  critical: {
    meaning: "Immediate action required, potential loss",
    usage: "System failures, risk breaches, trade errors",
    interruptLevel: "blocking", // Stops workflow
  },
  high: {
    meaning: "Urgent attention needed, time-sensitive",
    usage: "Significant market moves, approaching limits",
    interruptLevel: "prominent", // Banner + sound
  },
  medium: {
    meaning: "Review when possible, not urgent",
    usage: "Position updates, routine notifications",
    interruptLevel: "standard", // Notification badge
  },
  low: {
    meaning: "Informational, no action required",
    usage: "Background updates, confirmations",
    interruptLevel: "quiet", // Log only
  },
  info: {
    meaning: "Contextual information",
    usage: "Tips, documentation links, help",
    interruptLevel: "passive", // On-demand only
  },
} as const;
```

### 2.9 Review/Escalation State Tokens

```typescript
export const reviewStates = {
  // Review queue position
  unreviewed: {
    meaning: "Has not been seen by human",
    usage: "Queue management, workload tracking",
  },
  viewed: {
    meaning: "Seen but no action taken",
    usage: "Read receipts, acknowledgment tracking",
  },
  inProgress: {
    meaning: "Actively being reviewed",
    usage: "Lock indicators, concurrent editing",
  },
  
  // Escalation levels
  routineReview: {
    meaning: "Standard review process",
    usage: "Normal workflow, scheduled reviews",
  },
  expeditedReview: {
    meaning: "Prioritized for faster processing",
    usage: "Time-sensitive items, VIP requests",
  },
  escalatedReview: {
    meaning: "Elevated to senior reviewer",
    usage: "Complex decisions, policy exceptions",
  },
  executiveReview: {
    meaning: "Requires executive-level approval",
    usage: "High-value decisions, strategic items",
  },
} as const;
```

---

## 3. Material UI Theme Strategy

### 3.1 Semantic Token to MUI Palette Mapping

The MUI palette is extended to include operational semantics beyond standard color roles:

```typescript
// theme/nexus-palette.ts

import { PaletteOptions, alpha } from "@mui/material/styles";

/**
 * Nexus extends MUI's palette with operational semantics.
 * Standard palette roles (primary, secondary, error, warning, success, info)
 * are preserved but given operational meanings.
 */

export const nexusPalette: PaletteOptions = {
  mode: "dark",
  
  // === BACKGROUND LAYERS ===
  background: {
    default: "#0a0a0c",    // App shell (darkest)
    paper: "#111114",       // Cards, panels
    // Custom extensions via module augmentation
  },
  
  // === PRIMARY ACTION ===
  // Used for: Primary buttons, active states, links, focus rings
  primary: {
    main: "#3b82f6",
    light: "#60a5fa",
    dark: "#2563eb",
    contrastText: "#ffffff",
  },
  
  // === SECONDARY / AI ACCENT ===
  // Used for: AI/agent indicators, secondary actions
  secondary: {
    main: "#14b8a6",        // Teal - AI signature color
    light: "#2dd4bf",
    dark: "#0d9488",
    contrastText: "#ffffff",
  },
  
  // === SEMANTIC STATUS COLORS ===
  
  // SUCCESS: Positive outcomes, gains, healthy states
  success: {
    main: "#22c55e",
    light: "#4ade80",
    dark: "#16a34a",
    contrastText: "#ffffff",
  },
  
  // WARNING: Caution, approaching limits, degraded states
  warning: {
    main: "#f59e0b",
    light: "#fbbf24",
    dark: "#d97706",
    contrastText: "#000000",
  },
  
  // ERROR: Critical issues, losses, failures
  error: {
    main: "#ef4444",
    light: "#f87171",
    dark: "#dc2626",
    contrastText: "#ffffff",
  },
  
  // INFO: Neutral information, pending states
  info: {
    main: "#3b82f6",
    light: "#60a5fa",
    dark: "#2563eb",
    contrastText: "#ffffff",
  },
  
  // === TEXT HIERARCHY ===
  text: {
    primary: "#fafafa",      // Headlines, important content
    secondary: "#a1a1aa",    // Body text, descriptions
    disabled: "#71717a",     // Disabled, metadata
  },
  
  // === DIVIDERS ===
  divider: "#27272a",
  
  // === ACTION STATES ===
  action: {
    active: "#fafafa",
    hover: "rgba(250, 250, 250, 0.04)",
    selected: "rgba(59, 130, 246, 0.12)",
    disabled: "#71717a",
    disabledBackground: "rgba(255, 255, 255, 0.04)",
    focus: "rgba(59, 130, 246, 0.24)",
  },
};
```

### 3.2 Theme Extension Strategy

Extend MUI's theme with Nexus-specific tokens using module augmentation:

```typescript
// theme/nexus-theme-extensions.d.ts

import "@mui/material/styles";

declare module "@mui/material/styles" {
  interface Palette {
    // Operational backgrounds
    surface: {
      app: string;
      panel: string;
      elevated: string;
      overlay: string;
    };
    
    // Border semantics
    border: {
      subtle: string;
      medium: string;
      strong: string;
      focus: string;
    };
    
    // Agent/AI colors
    agent: {
      main: string;
      light: string;
      dark: string;
      contrastText: string;
    };
    
    // Operational states
    operational: {
      healthy: string;
      degraded: string;
      critical: string;
      offline: string;
    };
    
    // Financial semantics
    financial: {
      profit: string;
      loss: string;
      neutral: string;
    };
  }
  
  interface PaletteOptions {
    surface?: Palette["surface"];
    border?: Palette["border"];
    agent?: Palette["agent"];
    operational?: Palette["operational"];
    financial?: Palette["financial"];
  }
  
  interface TypeBackground {
    elevated?: string;
    overlay?: string;
  }
  
  interface TypographyVariants {
    metric: React.CSSProperties;
    metricLabel: React.CSSProperties;
    code: React.CSSProperties;
    timestamp: React.CSSProperties;
  }
  
  interface TypographyVariantsOptions {
    metric?: React.CSSProperties;
    metricLabel?: React.CSSProperties;
    code?: React.CSSProperties;
    timestamp?: React.CSSProperties;
  }
}

declare module "@mui/material/Typography" {
  interface TypographyPropsVariantOverrides {
    metric: true;
    metricLabel: true;
    code: true;
    timestamp: true;
  }
}
```

### 3.3 Palette Augmentation Implementation

```typescript
// theme/nexus-extended-palette.ts

import { createTheme, alpha } from "@mui/material/styles";
import { nexusPalette } from "./nexus-palette";

const baseColors = {
  blue: {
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
  },
  teal: {
    50: "#f0fdfa",
    100: "#ccfbf1",
    200: "#99f6e4",
    300: "#5eead4",
    400: "#2dd4bf",
    500: "#14b8a6",
    600: "#0d9488",
    700: "#0f766e",
    800: "#115e59",
    900: "#134e4a",
  },
  zinc: {
    50: "#fafafa",
    100: "#f4f4f5",
    200: "#e4e4e7",
    300: "#d4d4d8",
    400: "#a1a1aa",
    500: "#71717a",
    600: "#52525b",
    700: "#3f3f46",
    800: "#27272a",
    900: "#18181b",
    950: "#111114",
  },
  green: {
    500: "#22c55e",
    400: "#4ade80",
    600: "#16a34a",
  },
  amber: {
    500: "#f59e0b",
    400: "#fbbf24",
    600: "#d97706",
  },
  red: {
    500: "#ef4444",
    400: "#f87171",
    600: "#dc2626",
  },
};

export const nexusExtendedPalette = {
  ...nexusPalette,
  
  // === SURFACE LAYERS ===
  surface: {
    app: "#0a0a0c",         // Outermost shell
    panel: "#111114",        // Cards, sidebars
    elevated: "#18181b",     // Popovers, dropdowns
    overlay: "rgba(0, 0, 0, 0.6)", // Modal backdrops
  },
  
  // === BORDER SEMANTICS ===
  border: {
    subtle: baseColors.zinc[800],    // Default borders
    medium: baseColors.zinc[700],    // Emphasized borders
    strong: baseColors.zinc[600],    // High contrast borders
    focus: baseColors.blue[500],     // Focus rings
  },
  
  // === AGENT/AI PALETTE ===
  agent: {
    main: baseColors.teal[500],
    light: baseColors.teal[400],
    dark: baseColors.teal[600],
    contrastText: "#ffffff",
  },
  
  // === OPERATIONAL STATES ===
  operational: {
    healthy: baseColors.green[500],
    degraded: baseColors.amber[500],
    critical: baseColors.red[500],
    offline: baseColors.zinc[500],
  },
  
  // === FINANCIAL SEMANTICS ===
  financial: {
    profit: baseColors.green[500],   // Gains, positive returns
    loss: baseColors.red[500],       // Losses, negative returns
    neutral: baseColors.zinc[400],   // Unchanged, zero
  },
};
```

### 3.4 Typography Extension

```typescript
// theme/nexus-typography.ts

import { TypographyOptions } from "@mui/material/styles/createTypography";

export const nexusTypography: TypographyOptions = {
  fontFamily: '"Geist", "Inter", -apple-system, BlinkMacSystemFont, sans-serif',
  fontSize: 14,
  
  // === HEADINGS ===
  h1: {
    fontSize: "2rem",        // 32px - Page titles
    fontWeight: 600,
    lineHeight: 1.2,
    letterSpacing: "-0.025em",
  },
  h2: {
    fontSize: "1.5rem",      // 24px - Section headers
    fontWeight: 600,
    lineHeight: 1.25,
    letterSpacing: "-0.02em",
  },
  h3: {
    fontSize: "1.25rem",     // 20px - Panel headers
    fontWeight: 600,
    lineHeight: 1.3,
    letterSpacing: "-0.015em",
  },
  h4: {
    fontSize: "1.125rem",    // 18px - Card titles
    fontWeight: 600,
    lineHeight: 1.35,
  },
  h5: {
    fontSize: "1rem",        // 16px - Subsection headers
    fontWeight: 600,
    lineHeight: 1.4,
  },
  h6: {
    fontSize: "0.875rem",    // 14px - Small headers
    fontWeight: 600,
    lineHeight: 1.4,
  },
  
  // === BODY TEXT ===
  body1: {
    fontSize: "0.875rem",    // 14px - Primary body
    lineHeight: 1.5,
  },
  body2: {
    fontSize: "0.75rem",     // 12px - Secondary body
    lineHeight: 1.5,
  },
  
  // === UTILITY VARIANTS ===
  subtitle1: {
    fontSize: "0.875rem",    // 14px - Emphasized secondary
    fontWeight: 500,
    lineHeight: 1.5,
  },
  subtitle2: {
    fontSize: "0.75rem",     // 12px - Small emphasized
    fontWeight: 500,
    lineHeight: 1.5,
  },
  caption: {
    fontSize: "0.6875rem",   // 11px - Metadata, timestamps
    lineHeight: 1.4,
  },
  overline: {
    fontSize: "0.6875rem",   // 11px - Labels, categories
    fontWeight: 600,
    lineHeight: 1.4,
    letterSpacing: "0.05em",
    textTransform: "uppercase",
  },
  button: {
    fontSize: "0.8125rem",   // 13px - Button text
    fontWeight: 500,
    textTransform: "none",
  },
  
  // === NEXUS CUSTOM VARIANTS ===
  metric: {
    fontSize: "1.75rem",     // 28px - Large numbers
    fontWeight: 600,
    lineHeight: 1.1,
    fontFeatureSettings: '"tnum"', // Tabular numbers
    letterSpacing: "-0.02em",
  },
  metricLabel: {
    fontSize: "0.6875rem",   // 11px - Metric labels
    fontWeight: 500,
    lineHeight: 1.4,
    textTransform: "uppercase",
    letterSpacing: "0.04em",
  },
  code: {
    fontFamily: '"Geist Mono", "JetBrains Mono", monospace',
    fontSize: "0.8125rem",   // 13px - Code blocks
    lineHeight: 1.5,
  },
  timestamp: {
    fontFamily: '"Geist Mono", "JetBrains Mono", monospace',
    fontSize: "0.6875rem",   // 11px - Timestamps
    lineHeight: 1.4,
    fontFeatureSettings: '"tnum"',
  },
};
```

### 3.5 Reusable sx Conventions

```typescript
// theme/nexus-sx-patterns.ts

import { SxProps, Theme, alpha } from "@mui/material/styles";

/**
 * Reusable sx patterns for consistent styling across Nexus.
 * Import and spread these into component sx props.
 */

// === SURFACE PATTERNS ===

export const sxPanel: SxProps<Theme> = {
  bgcolor: "background.paper",
  border: 1,
  borderColor: "divider",
  borderRadius: 2,
};

export const sxElevatedPanel: SxProps<Theme> = {
  ...sxPanel,
  bgcolor: "surface.elevated",
  borderColor: "border.medium",
};

export const sxInteractivePanel: SxProps<Theme> = {
  ...sxPanel,
  cursor: "pointer",
  transition: "border-color 0.15s ease",
  "&:hover": {
    borderColor: "border.medium",
  },
};

// === TEXT PATTERNS ===

export const sxTruncate: SxProps<Theme> = {
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
};

export const sxLineClamp = (lines: number): SxProps<Theme> => ({
  overflow: "hidden",
  display: "-webkit-box",
  WebkitLineClamp: lines,
  WebkitBoxOrient: "vertical",
});

// === LAYOUT PATTERNS ===

export const sxFlexCenter: SxProps<Theme> = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

export const sxFlexBetween: SxProps<Theme> = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
};

export const sxFlexStart: SxProps<Theme> = {
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-start",
};

export const sxStack = (gap: number = 2): SxProps<Theme> => ({
  display: "flex",
  flexDirection: "column",
  gap,
});

// === STATUS PATTERNS ===

export const sxStatusDot = (color: string): SxProps<Theme> => ({
  width: 8,
  height: 8,
  borderRadius: "50%",
  bgcolor: color,
  boxShadow: (theme) => `0 0 0 2px ${alpha(color, 0.2)}`,
});

export const sxStatusBadge = (color: string): SxProps<Theme> => ({
  px: 1,
  py: 0.25,
  borderRadius: 0.5,
  bgcolor: (theme) => alpha(color, 0.12),
  color: color,
  fontSize: "0.6875rem",
  fontWeight: 600,
});

// === INTERACTIVE PATTERNS ===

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

export const sxFocusRing: SxProps<Theme> = {
  outline: "none",
  "&:focus-visible": {
    boxShadow: (theme) => `0 0 0 2px ${theme.palette.primary.main}`,
  },
};
```

### 3.6 Theme Organization Strategy

```
theme/
├── index.ts                    # Main theme export
├── nexus-theme.ts              # createTheme composition
├── nexus-palette.ts            # Color definitions
├── nexus-extended-palette.ts   # Nexus-specific colors
├── nexus-typography.ts         # Typography definitions
├── nexus-components.ts         # Component overrides
├── nexus-sx-patterns.ts        # Reusable sx objects
├── nexus-theme-extensions.d.ts # TypeScript augmentation
└── tokens/
    ├── operational.ts          # Operational state tokens
    ├── risk.ts                 # Risk state tokens
    ├── workflow.ts             # Workflow state tokens
    ├── agent.ts                # AI/Agent state tokens
    └── index.ts                # Token barrel export
```

---

## 4. Surface & Elevation Hierarchy

### 4.1 Visual Depth Philosophy

Nexus uses a **flat hierarchy with subtle layering**. Elevation is semantic, not decorative:

- **No drop shadows** for standard UI elements
- **Borders define boundaries**, not shadows
- **Background color shifts** indicate layer changes
- **Shadows reserved** for floating elements only (popovers, modals)

#### Layer Stack

```
┌─────────────────────────────────────────────────────────────┐
│  LAYER 5: BLOCKING OVERLAY (z-1400)                         │
│  Modal dialogs, critical alerts                             │
│  Background: overlay (60% black)                            │
│  Surface: elevated + shadow                                 │
├─────────────────────────────────────────────────────────────┤
│  LAYER 4: FLOATING (z-1300)                                 │
│  Popovers, dropdowns, tooltips                              │
│  Background: elevated                                       │
│  Border: medium                                             │
│  Shadow: subtle                                             │
├─────────────────────────────────────────────────────────────┤
│  LAYER 3: DRAWER (z-1200)                                   │
│  Side drawers, slide-over panels                            │
│  Background: panel                                          │
│  Border: subtle (on open edge)                              │
├─────────────────────────────────────────────────────────────┤
│  LAYER 2: PANEL (z-auto)                                    │
│  Cards, workspace panels, sidebar                           │
│  Background: panel                                          │
│  Border: subtle                                             │
├─────────────────────────────────────────────────────────────┤
│  LAYER 1: SHELL (z-auto)                                    │
│  App bar, navigation chrome                                 │
│  Background: panel                                          │
│  Border: subtle (on content edge)                           │
├─────────────────────────────────────────────────────────────┤
│  LAYER 0: APP (z-auto)                                      │
│  Main content area, workspace background                    │
│  Background: app (darkest)                                  │
└─────────────────────────────────────────────────────────────┘
```

### 4.2 Background Color Definitions

```typescript
export const surfaceColors = {
  // Layer 0: App background
  app: "#0a0a0c",
  
  // Layer 1-2: Shell and panels
  panel: "#111114",
  
  // Layer 3: Drawers (same as panel, distinct via position)
  drawer: "#111114",
  
  // Layer 4: Floating elements
  elevated: "#18181b",
  
  // Layer 5: Overlay backdrop
  overlay: "rgba(0, 0, 0, 0.6)",
  
  // Hover state (applied additively)
  hover: "rgba(250, 250, 250, 0.04)",
  
  // Selected state
  selected: "rgba(59, 130, 246, 0.12)",
};
```

### 4.3 Border & Divider Semantics

| Border Type | Color | Usage |
|-------------|-------|-------|
| **Subtle** | `#27272a` | Default panel borders, dividers between sections |
| **Medium** | `#3f3f46` | Hover states, emphasized boundaries, floating element borders |
| **Strong** | `#52525b` | High-contrast needs, active states |
| **Focus** | `#3b82f6` | Focus rings, selected borders |

```typescript
export const borderStyles = {
  panel: `1px solid ${surfaceColors.border.subtle}`,
  elevated: `1px solid ${surfaceColors.border.medium}`,
  focus: `2px solid ${surfaceColors.border.focus}`,
};
```

### 4.4 Contrast Strategy

Dark backgrounds require careful contrast management:

```
TEXT ON BACKGROUNDS
────────────────────────────────────────────────────
Background     Primary Text   Secondary Text   Ratio
────────────────────────────────────────────────────
app (#0a0a0c)  #fafafa       #a1a1aa          15.3:1 / 7.2:1
panel (#111114) #fafafa       #a1a1aa          14.1:1 / 6.6:1
elevated (#18181b) #fafafa    #a1a1aa          12.4:1 / 5.8:1
────────────────────────────────────────────────────
All combinations exceed WCAG AA (4.5:1) for normal text
```

### 4.5 Dark Mode Layering Guidance

1. **Never use pure black (#000000)** - causes "halation" effect on OLED screens
2. **Increase lightness for each layer** - app → panel → elevated
3. **Use consistent gray scale** - all grays from same family (zinc)
4. **Borders lighter than backgrounds** - creates subtle definition
5. **Colored elements on dark need reduced saturation** - prevents eye strain

---

## 5. Typography System

### 5.1 Semantic Typography Roles

| Role | Variant | Size | Weight | Use Case |
|------|---------|------|--------|----------|
| **Workspace Title** | h2 | 24px | 600 | Top-level workspace identification |
| **Panel Header** | h4 | 18px | 600 | Major panel/card titles |
| **Section Header** | h5 | 16px | 600 | Subsections within panels |
| **Group Label** | overline | 11px | 600 | Navigation groups, field labels |
| **Body Primary** | body1 | 14px | 400 | Main content text |
| **Body Secondary** | body2 | 12px | 400 | Supporting text, descriptions |
| **Metric Value** | metric | 28px | 600 | Large numerical displays |
| **Metric Label** | metricLabel | 11px | 500 | Labels for metrics |
| **Status Label** | caption | 11px | 500 | Status indicators, badges |
| **Timestamp** | timestamp | 11px | 400 | Times, dates, versions |
| **Code/Technical** | code | 13px | 400 | IDs, tickers, technical values |

### 5.2 Hierarchy Rationale

```
VISUAL WEIGHT DISTRIBUTION
════════════════════════════════════════════════════════════════

████████████████████████████████  Metric Values (28px, 600)
                                  Highest attention, key numbers

██████████████████████            Workspace Title (24px, 600)
                                  Workspace identification

████████████████                  Panel Header (18px, 600)
                                  Panel-level organization

██████████████                    Section Header (16px, 600)
                                  Subsection grouping

████████████                      Body Primary (14px, 400)
                                  Primary content

██████████                        Body Secondary (12px, 400)
                                  Supporting content

████████                          Labels/Meta (11px, varies)
                                  Navigation, timestamps, status
```

### 5.3 Readability Strategy

#### Line Length

- **Maximum**: 80 characters for prose content
- **Optimal**: 60-70 characters for body text
- **Data tables**: No limit, use horizontal scroll

#### Line Height

| Content Type | Line Height | Rationale |
|--------------|-------------|-----------|
| Headings | 1.2-1.3 | Tight for impact |
| Body text | 1.5 | Comfortable reading |
| Data-dense | 1.3-1.4 | Maximize density |
| Long-form | 1.6 | Extended reading |

#### Font Features

```css
/* Tabular numbers for aligned data */
.metric-value {
  font-feature-settings: "tnum";
}

/* Proportional numbers for prose */
.prose {
  font-feature-settings: "pnum";
}

/* Slashed zero for disambiguation */
.ticker, .code {
  font-feature-settings: "zero";
}
```

### 5.4 Dense-Data Ergonomics

For data-heavy views (tables, lists, dashboards):

1. **Use monospace for numbers** - ensures column alignment
2. **Right-align numerical data** - easier comparison
3. **Consistent decimal places** - visual rhythm
4. **Muted labels, prominent values** - hierarchy through color
5. **Zebra striping only when needed** - adds visual noise

```typescript
// Example: Dense table typography
const denseTableStyles = {
  header: {
    fontSize: "0.6875rem",  // 11px
    fontWeight: 600,
    textTransform: "uppercase",
    letterSpacing: "0.05em",
    color: "text.secondary",
  },
  cell: {
    fontSize: "0.8125rem",  // 13px
    fontFamily: "monospace",
    fontFeatureSettings: '"tnum"',
  },
  numericCell: {
    textAlign: "right",
  },
};
```

---

## 6. Density & Spacing System

### 6.1 Spacing Scale

Nexus uses a **4px base unit** for all spacing:

```typescript
export const spacing = {
  0: "0px",
  0.5: "2px",   // Micro gaps
  1: "4px",     // Tight spacing
  1.5: "6px",   // Button padding
  2: "8px",     // Default gap
  2.5: "10px",  // Relaxed gap
  3: "12px",    // Section gap
  4: "16px",    // Panel padding
  5: "20px",    // Large gap
  6: "24px",    // Section margin
  8: "32px",    // Large section
  10: "40px",   // Page margin
  12: "48px",   // Major section
  16: "64px",   // Full bleed
};

// MUI theme spacing configuration
// theme.spacing(1) = 4px
// theme.spacing(2) = 8px
// etc.
```

### 6.2 Density Modes

```typescript
export const densityModes = {
  compact: {
    name: "Compact",
    description: "Maximum density for active trading",
    scale: 0.75,
    lineHeight: 1.3,
    cellPadding: 1,      // 4px
    panelPadding: 2,     // 8px
    gap: 1.5,            // 6px
  },
  standard: {
    name: "Standard",
    description: "Balanced for general operations",
    scale: 1.0,
    lineHeight: 1.5,
    cellPadding: 1.5,    // 6px
    panelPadding: 3,     // 12px
    gap: 2,              // 8px
  },
  comfortable: {
    name: "Comfortable",
    description: "Relaxed for review and investigation",
    scale: 1.25,
    lineHeight: 1.6,
    cellPadding: 2,      // 8px
    panelPadding: 4,     // 16px
    gap: 3,              // 12px
  },
};
```

### 6.3 Table Density Strategy

| Density | Row Height | Cell Padding | Font Size | Use Case |
|---------|------------|--------------|-----------|----------|
| **Compact** | 32px | 4px 8px | 12px | Trading blotters, high-volume lists |
| **Standard** | 40px | 6px 12px | 13px | General data tables |
| **Comfortable** | 48px | 8px 16px | 14px | Review queues, detailed records |

```typescript
// DataGrid density configuration
export const dataGridDensity = {
  compact: {
    rowHeight: 32,
    headerHeight: 36,
    fontSize: "0.75rem",
  },
  standard: {
    rowHeight: 40,
    headerHeight: 44,
    fontSize: "0.8125rem",
  },
  comfortable: {
    rowHeight: 48,
    headerHeight: 52,
    fontSize: "0.875rem",
  },
};
```

### 6.4 Workstation Ergonomics

#### Screen Real Estate Allocation

```
┌────────────────────────────────────────────────────────────────┐
│ TOP BAR (48px fixed)                                           │
├────────┬───────────────────────────────────────────┬───────────┤
│        │                                           │           │
│ SIDE   │           MAIN WORKSPACE                  │  CONTEXT  │
│ BAR    │           (fluid)                         │  PANEL    │
│        │                                           │           │
│ (240px │           Primary operational area        │  (320px   │
│  or    │           Minimum: 800px                  │   or      │
│ 64px   │                                           │  collapsed)│
│ when   │                                           │           │
│ mini)  │                                           │           │
│        │                                           │           │
├────────┴───────────────────────────────────────────┴───────────┤
│ STATUS BAR (optional, 24px)                                    │
└────────────────────────────────────────────────────────────────┘
```

#### Responsive Density Adjustments

| Viewport Width | Recommended Density | Sidebar State |
|----------------|---------------------|---------------|
| < 1280px | Compact | Collapsed |
| 1280-1920px | Standard | Expanded or Collapsed |
| > 1920px | Comfortable | Expanded |

### 6.5 Mode-Specific Recommendations

#### Compact Trader Mode

- Collapsed sidebar (64px icons only)
- Compact tables with maximum rows visible
- Mini charts and sparklines
- Keyboard-driven navigation
- Minimal chrome, maximum data

#### Standard Operational Mode

- Expanded sidebar with labels
- Standard table density
- Full charts with controls
- Mouse + keyboard navigation
- Balanced chrome and data

#### Review/Investigation Mode

- Expanded sidebar + context panel
- Comfortable table density with full details
- Large charts with annotations
- Mouse-driven with detail on demand
- Enhanced chrome for context

---

## 7. Operational Severity Semantics

### 7.1 Severity Levels

```typescript
export const severityLevels = {
  healthy: {
    color: "#22c55e",        // Green
    background: alpha("#22c55e", 0.12),
    meaning: "All systems nominal",
    attention: "none",
    animation: "none",
  },
  
  degraded: {
    color: "#f59e0b",        // Amber
    background: alpha("#f59e0b", 0.12),
    meaning: "Partial issues, monitoring required",
    attention: "passive",
    animation: "none",
  },
  
  warning: {
    color: "#f59e0b",        // Amber
    background: alpha("#f59e0b", 0.12),
    meaning: "Attention needed, not yet critical",
    attention: "active",
    animation: "pulse-subtle",
  },
  
  critical: {
    color: "#ef4444",        // Red
    background: alpha("#ef4444", 0.12),
    meaning: "Immediate action required",
    attention: "urgent",
    animation: "pulse",
  },
  
  blocked: {
    color: "#ef4444",        // Red
    background: alpha("#ef4444", 0.16),
    meaning: "Cannot proceed, intervention required",
    attention: "blocking",
    animation: "pulse-strong",
  },
  
  pendingReview: {
    color: "#3b82f6",        // Blue
    background: alpha("#3b82f6", 0.12),
    meaning: "Awaiting human decision",
    attention: "active",
    animation: "none",
  },
  
  escalated: {
    color: "#a855f7",        // Purple
    background: alpha("#a855f7", 0.12),
    meaning: "Elevated to senior reviewer",
    attention: "active",
    animation: "pulse-subtle",
  },
  
  automated: {
    color: "#14b8a6",        // Teal
    background: alpha("#14b8a6", 0.12),
    meaning: "Handled by AI/automation",
    attention: "passive",
    animation: "none",
  },
  
  humanReviewed: {
    color: "#22c55e",        // Green
    background: alpha("#22c55e", 0.08),
    meaning: "Human has verified",
    attention: "none",
    animation: "none",
  },
};
```

### 7.2 Color Usage Philosophy

#### Color Meaning Rules

1. **Green** = Positive, healthy, success, profit, approved
2. **Red** = Negative, critical, failure, loss, rejected
3. **Amber/Orange** = Caution, warning, degraded, review needed
4. **Blue** = Neutral action, info, pending, primary interaction
5. **Teal** = AI/Agent related, automated, intelligent
6. **Purple** = Escalated, elevated, special handling
7. **Gray** = Neutral, inactive, disabled, historical

#### Never Use Color Alone

Every semantic state must be distinguishable without color:

- Add **icons** (check, x, warning triangle)
- Use **text labels** (Approved, Rejected, Pending)
- Include **patterns** (stripes for warning backgrounds)
- Provide **shapes** (dot, square, triangle for status)

### 7.3 Motion Guidance

#### Animation Intensity by Severity

| Severity | Animation | Duration | Purpose |
|----------|-----------|----------|---------|
| **Healthy** | None | - | No attention needed |
| **Degraded** | None | - | Background awareness |
| **Warning** | Subtle pulse | 2s | Gentle attention draw |
| **Critical** | Pulse | 1.5s | Clear attention demand |
| **Blocked** | Strong pulse | 1s | Urgent action required |

#### Animation Definitions

```typescript
export const severityAnimations = {
  none: {},
  
  "pulse-subtle": {
    animation: "pulse-subtle 2s ease-in-out infinite",
    "@keyframes pulse-subtle": {
      "0%, 100%": { opacity: 1 },
      "50%": { opacity: 0.7 },
    },
  },
  
  pulse: {
    animation: "pulse 1.5s ease-in-out infinite",
    "@keyframes pulse": {
      "0%, 100%": { opacity: 1, transform: "scale(1)" },
      "50%": { opacity: 0.8, transform: "scale(1.02)" },
    },
  },
  
  "pulse-strong": {
    animation: "pulse-strong 1s ease-in-out infinite",
    "@keyframes pulse-strong": {
      "0%, 100%": { opacity: 1, boxShadow: "0 0 0 0 currentColor" },
      "50%": { opacity: 0.9, boxShadow: "0 0 0 4px transparent" },
    },
  },
};
```

### 7.4 Attention Escalation Rules

```
TIME-BASED ESCALATION
────────────────────────────────────────────────────────────────

Warning appears → 5 min → Increase animation
                         └─ Add notification badge

Warning persists → 15 min → Escalate to Critical
                           └─ Add sound alert (if enabled)
                           └─ Add banner notification

Critical persists → 30 min → Escalate to Blocked
                            └─ Show blocking modal
                            └─ Require acknowledgment

RULE: Never auto-dismiss Critical or Blocked alerts
RULE: Allow snooze for Warning (max 3 times, 5 min each)
RULE: Log all escalation events for audit
```

---

## 8. AI / Agent UX Language

### 8.1 Agent Visual Differentiation

AI agents must be **visually distinct** from passive UI elements:

| Element Type | Visual Treatment |
|--------------|------------------|
| **Passive Dashboard** | Static cards, user-triggered refresh |
| **Static Alert** | Badge/banner, no animation, human-generated |
| **Background Automation** | Subtle indicator, logs available on demand |
| **Active AI Agent** | Teal accent, animated indicator, live status |

### 8.2 Agent Activity States

```typescript
export const agentActivityStates = {
  dormant: {
    icon: "SmartToyOutlined",
    color: "text.secondary",
    indicator: "none",
    label: "Inactive",
  },
  
  initializing: {
    icon: "SmartToy",
    color: "agent.main",
    indicator: "spinner",
    label: "Starting...",
  },
  
  observing: {
    icon: "Visibility",
    color: "agent.light",
    indicator: "pulse-subtle",
    label: "Monitoring",
  },
  
  analyzing: {
    icon: "Psychology",
    color: "agent.main",
    indicator: "progress",
    label: "Analyzing",
  },
  
  executing: {
    icon: "PlayArrow",
    color: "agent.main",
    indicator: "progress-active",
    label: "Executing",
  },
  
  paused: {
    icon: "Pause",
    color: "warning.main",
    indicator: "static",
    label: "Paused",
  },
  
  completed: {
    icon: "CheckCircle",
    color: "success.main",
    indicator: "none",
    label: "Completed",
  },
  
  failed: {
    icon: "Error",
    color: "error.main",
    indicator: "none",
    label: "Failed",
  },
};
```

### 8.3 Agent Execution States

```typescript
export const agentExecutionStates = {
  queued: {
    meaning: "Waiting to start",
    showProgress: false,
    cancellable: true,
  },
  
  running: {
    meaning: "Actively processing",
    showProgress: true,
    cancellable: true,
  },
  
  waiting: {
    meaning: "Paused for external input/event",
    showProgress: false,
    showWaitReason: true,
    cancellable: true,
  },
  
  reviewing: {
    meaning: "Agent output awaiting human review",
    showProgress: false,
    showReviewActions: true,
    cancellable: false,
  },
};
```

### 8.4 Agent Review States

```typescript
export const agentReviewStates = {
  notRequired: {
    label: "Auto-approved",
    action: null,
    color: "text.secondary",
  },
  
  pendingReview: {
    label: "Review Required",
    action: ["approve", "reject", "modify"],
    color: "warning.main",
  },
  
  approved: {
    label: "Approved",
    reviewer: "human",
    timestamp: true,
    color: "success.main",
  },
  
  rejected: {
    label: "Rejected",
    reviewer: "human",
    reason: true,
    timestamp: true,
    color: "error.main",
  },
  
  modified: {
    label: "Modified & Approved",
    reviewer: "human",
    changes: true,
    timestamp: true,
    color: "info.main",
  },
};
```

### 8.5 Confidence Semantics

```typescript
export const confidenceDisplay = {
  high: {
    range: [0.9, 1.0],
    label: "High Confidence",
    color: "success.main",
    icon: "CheckCircle",
    guidance: "Agent is confident. Review optional.",
  },
  
  moderate: {
    range: [0.6, 0.9],
    label: "Moderate Confidence",
    color: "warning.main",
    icon: "Help",
    guidance: "Agent suggests review before action.",
  },
  
  low: {
    range: [0.0, 0.6],
    label: "Low Confidence",
    color: "error.main",
    icon: "Warning",
    guidance: "Human decision recommended.",
  },
};

// Visual representation
export const ConfidenceIndicator = ({ score }: { score: number }) => {
  const level = score >= 0.9 ? "high" : score >= 0.6 ? "moderate" : "low";
  const config = confidenceDisplay[level];
  
  return (
    <Tooltip title={config.guidance}>
      <Chip
        icon={<config.icon />}
        label={`${Math.round(score * 100)}%`}
        size="small"
        sx={{ 
          bgcolor: alpha(config.color, 0.12),
          color: config.color,
        }}
      />
    </Tooltip>
  );
};
```

### 8.6 Escalation Semantics

```typescript
export const escalationTriggers = {
  confidenceThreshold: {
    trigger: "Confidence below 60%",
    action: "Escalate to human review",
    automated: true,
  },
  
  valueThreshold: {
    trigger: "Transaction value exceeds limit",
    action: "Require senior approval",
    automated: true,
  },
  
  anomalyDetected: {
    trigger: "Unusual pattern detected",
    action: "Flag for investigation",
    automated: true,
  },
  
  manualEscalation: {
    trigger: "Human requested escalation",
    action: "Route to specified reviewer",
    automated: false,
  },
  
  timeoutEscalation: {
    trigger: "No response within SLA",
    action: "Escalate to next tier",
    automated: true,
  },
};
```

### 8.7 Collaboration Semantics

```typescript
export const collaborationModes = {
  humanLed: {
    label: "Human-Led",
    description: "Human makes decisions, AI provides suggestions",
    agentRole: "advisor",
    approvalRequired: false,
  },
  
  collaborative: {
    label: "Collaborative",
    description: "AI proposes, human approves or modifies",
    agentRole: "proposer",
    approvalRequired: true,
  },
  
  agentLed: {
    label: "Agent-Led",
    description: "AI executes within guardrails, human monitors",
    agentRole: "executor",
    approvalRequired: false, // but reviewable
  },
  
  fullyAutonomous: {
    label: "Autonomous",
    description: "AI operates independently within policy",
    agentRole: "autonomous",
    approvalRequired: false,
    auditRequired: true,
  },
};
```

---

## 9. Reusable Workspace Primitives

### 9.1 WorkspaceShell

The root container for any Nexus workspace.

```typescript
interface WorkspaceShellProps {
  /** Current platform context */
  platform: Platform;
  /** Sidebar collapse state */
  sidebarCollapsed?: boolean;
  /** Show context panel on right */
  showContextPanel?: boolean;
  /** Context panel width */
  contextPanelWidth?: number;
  /** Page content */
  children: ReactNode;
}

// Structure:
// ┌─────────────────────────────────────────────────────────┐
// │ TopBar                                                  │
// ├─────────┬───────────────────────────────────┬───────────┤
// │ Sidebar │ Main Content (children)           │ Context   │
// │         │                                   │ Panel     │
// │         │                                   │ (optional)│
// └─────────┴───────────────────────────────────┴───────────┘
```

### 9.2 WorkspaceGrid

Responsive grid for dashboard layouts.

```typescript
interface WorkspaceGridProps {
  children: ReactNode;
  columns?: ResponsiveColumns;
  spacing?: number;
  /** Minimum item width before wrapping */
  minItemWidth?: number;
}

type ResponsiveColumns = {
  xs?: number;  // < 600px
  sm?: number;  // 600-900px
  md?: number;  // 900-1200px
  lg?: number;  // 1200-1536px
  xl?: number;  // > 1536px
};

// Usage:
<WorkspaceGrid columns={{ xs: 1, sm: 2, md: 3, lg: 4 }}>
  <StatCard ... />
  <StatCard ... />
  <StatCard ... />
  <StatCard ... />
</WorkspaceGrid>
```

### 9.3 SplitPanelLayout

Two-panel layout with configurable ratio.

```typescript
interface SplitPanelLayoutProps {
  /** Left and right panel content */
  children: [ReactNode, ReactNode];
  /** Split ratio */
  ratio?: "1:1" | "1:2" | "2:1" | "1:3" | "3:1";
  /** Orientation */
  direction?: "horizontal" | "vertical";
  /** Allow user resize */
  resizable?: boolean;
  /** Collapse threshold */
  minPanelSize?: number;
}

// Usage:
<SplitPanelLayout ratio="2:1">
  <DataPanel>Main content</DataPanel>
  <ContextPanel>Supporting info</ContextPanel>
</SplitPanelLayout>
```

### 9.4 OperationalPanel

Standard panel with header, actions, and content area.

```typescript
interface OperationalPanelProps {
  title: string;
  subtitle?: string;
  /** Panel status indicator */
  status?: OperationalStatus;
  /** Header actions */
  actions?: ReactNode;
  /** Collapsible */
  collapsible?: boolean;
  defaultExpanded?: boolean;
  /** Loading state */
  loading?: boolean;
  /** Error state */
  error?: Error | null;
  /** Panel content */
  children: ReactNode;
}

// Usage:
<OperationalPanel
  title="Holdings"
  subtitle="Real-time positions"
  status="healthy"
  actions={<RefreshButton />}
  collapsible
>
  <HoldingsTable data={holdings} />
</OperationalPanel>
```

### 9.5 AlertStream

Real-time alert feed with severity filtering.

```typescript
interface AlertStreamProps {
  alerts: Alert[];
  /** Filter by severity */
  severityFilter?: Severity[];
  /** Max visible alerts */
  maxVisible?: number;
  /** Group similar alerts */
  groupSimilar?: boolean;
  /** On alert click */
  onAlertClick?: (alert: Alert) => void;
  /** On alert dismiss */
  onAlertDismiss?: (alertId: string) => void;
}

interface Alert {
  id: string;
  severity: Severity;
  title: string;
  message: string;
  timestamp: Date;
  source: string;
  actionable?: boolean;
  action?: AlertAction;
}
```

### 9.6 ReviewQueue

Queue of items awaiting human review.

```typescript
interface ReviewQueueProps {
  items: ReviewItem[];
  /** Queue title */
  title?: string;
  /** Show count badge */
  showCount?: boolean;
  /** Sort order */
  sortBy?: "priority" | "age" | "value";
  /** On item select */
  onItemSelect?: (item: ReviewItem) => void;
  /** Batch actions */
  batchActions?: BatchAction[];
}

interface ReviewItem {
  id: string;
  type: string;
  title: string;
  summary: string;
  priority: Priority;
  submittedAt: Date;
  submittedBy: string | "agent";
  value?: number;
  metadata?: Record<string, unknown>;
}
```

### 9.7 AgentActivityRail

Vertical rail showing active AI agents.

```typescript
interface AgentActivityRailProps {
  agents: AgentTask[];
  /** Collapsed to icons only */
  collapsed?: boolean;
  /** On agent click */
  onAgentClick?: (agent: AgentTask) => void;
  /** Position */
  position?: "left" | "right";
}

// Visual structure (expanded):
// ┌─────────────────────┐
// │ Active Agents (3)   │
// ├─────────────────────┤
// │ 🤖 Portfolio Opt    │
// │    ████████░░ 80%   │
// ├─────────────────────┤
// │ 🤖 Market Scanner   │
// │    Analyzing...     │
// ├─────────────────────┤
// │ ⚠️ Risk Check       │
// │    Review needed    │
// └─────────────────────┘
```

### 9.8 IntelligencePanel

Panel for AI-generated insights and intelligence.

```typescript
interface IntelligencePanelProps {
  insights: Insight[];
  /** Source attribution */
  showSource?: boolean;
  /** Confidence display */
  showConfidence?: boolean;
  /** Last updated */
  showTimestamp?: boolean;
  /** On insight action */
  onInsightAction?: (insight: Insight, action: string) => void;
}

interface Insight {
  id: string;
  type: "signal" | "recommendation" | "analysis" | "alert";
  title: string;
  content: string;
  confidence: number;
  source: string;
  generatedAt: Date;
  actions?: InsightAction[];
}
```

### 9.9 ContextDrawer

Slide-over panel for detailed context.

```typescript
interface ContextDrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  /** Drawer width */
  width?: number | string;
  /** Show close button */
  showClose?: boolean;
  /** Header actions */
  actions?: ReactNode;
  /** Drawer content */
  children: ReactNode;
}

// Usage:
<ContextDrawer
  open={showAssetDetail}
  onClose={() => setShowAssetDetail(false)}
  title="AAPL"
  subtitle="Apple Inc."
  width={480}
>
  <AssetDetailView asset={selectedAsset} />
</ContextDrawer>
```

### 9.10 AuditTimeline

Chronological timeline of events for audit purposes.

```typescript
interface AuditTimelineProps {
  events: AuditEvent[];
  /** Group by date */
  groupByDate?: boolean;
  /** Show actor avatars */
  showActors?: boolean;
  /** Expandable details */
  expandable?: boolean;
  /** Filter by event type */
  typeFilter?: EventType[];
}

interface AuditEvent {
  id: string;
  type: EventType;
  action: string;
  description: string;
  actor: Actor;
  timestamp: Date;
  metadata?: Record<string, unknown>;
  changes?: FieldChange[];
}

interface Actor {
  type: "user" | "agent" | "system";
  id: string;
  name: string;
  avatar?: string;
}
```

---

## 10. Anti-Patterns

### 10.1 Visual Anti-Patterns

| Anti-Pattern | Why It's Wrong | Nexus Alternative |
|--------------|----------------|-------------------|
| **Generic SaaS Dashboard** | Looks like every other admin template | Purpose-built operational workspace |
| **Crypto Casino Styling** | Unprofessional, distracting | Institutional, calm aesthetic |
| **Excessive Gradients** | Reduces information clarity | Solid colors with semantic meaning |
| **Arbitrary Card Layouts** | No information hierarchy | Panel-based workspace organization |
| **Neon Color Overload** | Eye strain, reduces focus | Muted palette with strategic accents |
| **Widget Clutter** | Information overload | Progressive disclosure, density modes |
| **Excessive Elevation** | Creates visual noise | Flat hierarchy with subtle layering |
| **Over-Animation** | Distracting during operations | Purposeful micro-interactions only |
| **Tailwind Utility Sprawl** | Inconsistent, hard to maintain | Semantic tokens + sx patterns |
| **Inconsistent Spacing** | Unprofessional appearance | Strict 4px grid system |

### 10.2 Architectural Anti-Patterns

```typescript
// ❌ WRONG: Inline styles everywhere
<Box style={{ padding: "13px", backgroundColor: "#1a1a1a" }}>

// ✅ CORRECT: Use theme and sx patterns
<Box sx={{ p: 3, bgcolor: "background.paper" }}>


// ❌ WRONG: Raw color values
<Typography color="#22c55e">Profit</Typography>

// ✅ CORRECT: Semantic color tokens
<Typography color="success.main">Profit</Typography>


// ❌ WRONG: Arbitrary magic numbers
<Box sx={{ mt: "17px", fontSize: "13.5px" }}>

// ✅ CORRECT: Use spacing scale and typography variants
<Box sx={{ mt: 4 }}>
  <Typography variant="body1">


// ❌ WRONG: Mixing component libraries
import { Button } from "@mui/material";
import { Card } from "some-other-ui-library";

// ✅ CORRECT: Single component system
import { Button, Card } from "@mui/material";


// ❌ WRONG: Color for meaning without alternatives
<Box sx={{ bgcolor: "error.main" }}>Error state</Box>

// ✅ CORRECT: Color + icon + text
<Alert severity="error" icon={<ErrorIcon />}>
  Error: Transaction failed
</Alert>
```

### 10.3 UX Anti-Patterns

| Anti-Pattern | Issue | Nexus Approach |
|--------------|-------|----------------|
| **Auto-dismissing critical alerts** | User may miss important info | Require acknowledgment |
| **Pagination for real-time data** | Disrupts monitoring flow | Virtual scrolling |
| **Modal for every action** | Interrupts workflow | Inline actions, drawers |
| **Hiding keyboard shortcuts** | Slows power users | Always-visible hints |
| **Auto-refresh without warning** | Data changes unexpectedly | Manual refresh + staleness indicator |
| **Infinite loading states** | User doesn't know what's happening | Skeleton + progress + timeout |
| **Silent failures** | User thinks action succeeded | Explicit error states |
| **Ambiguous agent actions** | User can't trust AI | Transparent reasoning + confidence |

### 10.4 Semantic Naming Anti-Patterns

```typescript
// ❌ WRONG: Visual naming
const colors = {
  darkGray: "#27272a",
  lightGreen: "#4ade80",
  bigText: "1.5rem",
};

// ✅ CORRECT: Semantic naming
const tokens = {
  borderSubtle: "#27272a",
  statusHealthy: "#4ade80",
  typographyH3: "1.5rem",
};


// ❌ WRONG: Generic component names
<Card1 />
<DataDisplay />
<InfoBox />

// ✅ CORRECT: Domain-specific names
<StatCard />
<HoldingsTable />
<AlertBanner />


// ❌ WRONG: Abbreviated, unclear names
<MC /> // What is this?
<DT /> // Data table? Date time?

// ✅ CORRECT: Clear, full names
<MarketConditions />
<DataTable />
```

### 10.5 Implementation Checklist

Before shipping any Nexus UI, verify:

- [ ] **No pure black backgrounds** (#000000)
- [ ] **No raw color values** in component code
- [ ] **No magic number spacing** (must be on 4px grid)
- [ ] **All semantic states** have non-color indicators
- [ ] **Keyboard navigation** works for all interactive elements
- [ ] **Focus indicators** visible on all focusable elements
- [ ] **Loading states** for all async operations
- [ ] **Error states** for all failure modes
- [ ] **Responsive behavior** tested at 1280px, 1920px, 2560px
- [ ] **Dark mode contrast** meets WCAG AA (4.5:1)
- [ ] **Agent actions** show confidence and are reviewable
- [ ] **No auto-dismiss** on warning/error/critical alerts
- [ ] **Timestamps** use consistent format and timezone handling
- [ ] **Data freshness** indicated for all real-time displays

---

## Appendix: Quick Reference

### Token Import Pattern

```typescript
import { nexusTheme, nexusColors } from "@/theme/nexus-theme";
import { 
  sxPanel, 
  sxFlexBetween, 
  sxStatusDot 
} from "@/theme/nexus-sx-patterns";
```

### Common sx Combinations

```typescript
// Panel with header and content
<Paper sx={{ ...sxPanel }}>
  <Box sx={{ ...sxFlexBetween, p: 2, borderBottom: 1, borderColor: "divider" }}>
    <Typography variant="h6">Title</Typography>
    <IconButton size="small">...</IconButton>
  </Box>
  <Box sx={{ p: 2 }}>
    Content
  </Box>
</Paper>

// Status indicator
<Box sx={{ ...sxFlexStart, gap: 1 }}>
  <Box sx={{ ...sxStatusDot(theme.palette.success.main) }} />
  <Typography variant="caption">Healthy</Typography>
</Box>

// Interactive card
<Card sx={{ ...sxInteractivePanel }}>
  ...
</Card>
```

### MUI DataGrid Premium Configuration

```typescript
import { DataGridPremium, GridColDef } from "@mui/x-data-grid-premium";

const nexusDataGridProps = {
  density: "compact",
  disableColumnMenu: false,
  disableSelectionOnClick: true,
  rowHeight: 40,
  headerHeight: 44,
  sx: {
    border: "none",
    "& .MuiDataGrid-cell": {
      borderColor: "divider",
    },
    "& .MuiDataGrid-columnHeaders": {
      bgcolor: "background.default",
      borderColor: "divider",
    },
    "& .MuiDataGrid-row:hover": {
      bgcolor: "action.hover",
    },
  },
};
```

---

*Document Version: 1.0*
*Last Updated: 2024*
*Maintainer: Nexus Design System Team*
