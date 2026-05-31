/**
 * Nexus Semantic Tokens - Operational Status
 *
 * These tokens define the semantic meaning of operational states,
 * independent of their visual representation.
 */

import { alpha } from "@mui/material/styles";

// Base colors (reference only - use semantic tokens in components)
const baseColors = {
  green: "#22c55e",
  amber: "#f59e0b",
  red: "#ef4444",
  blue: "#3b82f6",
  teal: "#14b8a6",
  purple: "#a855f7",
  zinc: {
    400: "#a1a1aa",
    500: "#71717a",
  },
};

/**
 * System Health States
 */
export const systemHealth = {
  healthy: {
    meaning: "All systems nominal, no action required",
    usage: "System status indicators, health dashboards",
    color: baseColors.green,
    background: alpha(baseColors.green, 0.12),
    icon: "CheckCircle",
  },
  degraded: {
    meaning: "Partial functionality, monitoring required",
    usage: "Service status, data quality warnings",
    color: baseColors.amber,
    background: alpha(baseColors.amber, 0.12),
    icon: "Warning",
  },
  critical: {
    meaning: "Major issues, immediate attention required",
    usage: "System failures, critical alerts",
    color: baseColors.red,
    background: alpha(baseColors.red, 0.12),
    icon: "Error",
  },
  unavailable: {
    meaning: "System or feature is offline",
    usage: "Service outages, disabled features",
    color: baseColors.zinc[500],
    background: alpha(baseColors.zinc[500], 0.12),
    icon: "CloudOff",
  },
} as const;

/**
 * Process States
 */
export const processStates = {
  idle: {
    meaning: "Ready but not currently active",
    usage: "Standby states, paused processes",
    color: baseColors.zinc[400],
    background: alpha(baseColors.zinc[400], 0.08),
    icon: "HourglassEmpty",
  },
  active: {
    meaning: "Currently processing or in progress",
    usage: "Running jobs, active sessions, live data",
    color: baseColors.blue,
    background: alpha(baseColors.blue, 0.12),
    icon: "PlayCircle",
  },
  completed: {
    meaning: "Process finished successfully",
    usage: "Completed tasks, settled transactions",
    color: baseColors.green,
    background: alpha(baseColors.green, 0.12),
    icon: "CheckCircle",
  },
  failed: {
    meaning: "Process encountered an error",
    usage: "Failed jobs, rejected transactions",
    color: baseColors.red,
    background: alpha(baseColors.red, 0.12),
    icon: "Cancel",
  },
  cancelled: {
    meaning: "Process was intentionally stopped",
    usage: "User-cancelled operations",
    color: baseColors.zinc[400],
    background: alpha(baseColors.zinc[400], 0.08),
    icon: "Block",
  },
} as const;

/**
 * Data Freshness States
 *
 * Based on actual Epicurus implementation:
 * - Account level: `epicurus_account_snapshots.observedAt` age
 * - Position level: Dual freshness (snapshot + quote)
 *
 * Thresholds: <=5m fresh, 5-10m recent, >=10m stale
 * @see epicurus-ledger-tables.tsx:1309, epicurus-repository.ts:1849
 */
export const dataFreshness = {
  fresh: {
    meaning: "Data is current (<=5 minutes old)",
    usage: "Account/position snapshots within 5 minutes",
    maxAgeMinutes: 5,
    color: baseColors.green,
    background: alpha(baseColors.green, 0.12),
    indicator: "solid",
    pulse: false,
    label: "Fresh",
  },
  recent: {
    meaning: "Data is slightly stale (5-10 minutes old)",
    usage: "Data nearing refresh threshold",
    maxAgeMinutes: 10,
    color: baseColors.amber,
    background: alpha(baseColors.amber, 0.12),
    indicator: "solid",
    pulse: false,
    label: "Recent",
  },
  stale: {
    meaning: "Data needs refresh (>10 minutes old)",
    usage: "Data beyond acceptable freshness window",
    maxAgeMinutes: Infinity,
    color: baseColors.red,
    background: alpha(baseColors.red, 0.12),
    indicator: "solid",
    pulse: true, // Subtle pulse to draw attention
    label: "Stale",
  },
} as const;

/**
 * Helper function to determine freshness state from age
 */
export const getFreshnessState = (
  ageMinutes: number
): keyof typeof dataFreshness => {
  if (ageMinutes <= 5) return "fresh";
  if (ageMinutes < 10) return "recent";
  return "stale";
};

/**
 * Helper to get freshness config from age
 */
export const getFreshnessConfig = (ageMinutes: number) => {
  const state = getFreshnessState(ageMinutes);
  return dataFreshness[state];
};

/**
 * Market Session States
 */
export const marketSession = {
  preMarket: {
    meaning: "Before regular trading hours",
    usage: "Session indicators, trading availability",
    color: baseColors.amber,
    label: "Pre-Market",
  },
  marketOpen: {
    meaning: "Regular trading session active",
    usage: "Live trading indicators",
    color: baseColors.green,
    label: "Market Open",
  },
  afterHours: {
    meaning: "After regular trading hours",
    usage: "Extended hours indicators",
    color: baseColors.amber,
    label: "After Hours",
  },
  marketClosed: {
    meaning: "Market is closed",
    usage: "Post-market indicators",
    color: baseColors.zinc[400],
    label: "Market Closed",
  },
  holiday: {
    meaning: "Market closed for holiday",
    usage: "Calendar indicators, trading disabled",
    color: baseColors.zinc[500],
    label: "Holiday",
  },
} as const;

// Type exports for TypeScript consumers
export type SystemHealthState = keyof typeof systemHealth;
export type ProcessState = keyof typeof processStates;
export type DataFreshnessState = keyof typeof dataFreshness;
export type MarketSessionState = keyof typeof marketSession;

// Re-export base colors for consistency
export { baseColors as operationalBaseColors };
