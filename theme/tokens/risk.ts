/**
 * Nexus Semantic Tokens - Risk States
 *
 * These tokens define the semantic meaning of risk-related states,
 * used throughout trading, investment, and governance workflows.
 */

import { alpha } from "@mui/material/styles";

// Base colors (reference only - use semantic tokens in components)
const baseColors = {
  green: "#22c55e",
  amber: "#f59e0b",
  red: "#ef4444",
  blue: "#3b82f6",
  zinc: {
    400: "#a1a1aa",
  },
};

/**
 * Risk Exposure Levels
 */
export const riskExposure = {
  withinLimits: {
    meaning: "All risk metrics within acceptable bounds",
    usage: "Portfolio risk, position sizing",
    color: baseColors.green,
    background: alpha(baseColors.green, 0.12),
    threshold: "0-80%",
    icon: "CheckCircle",
  },
  approachingLimit: {
    meaning: "Risk metrics nearing threshold (80-100%)",
    usage: "Warning states for risk dashboards",
    color: baseColors.amber,
    background: alpha(baseColors.amber, 0.12),
    threshold: "80-100%",
    icon: "Warning",
  },
  atLimit: {
    meaning: "Risk at maximum allowed level",
    usage: "Position limit reached",
    color: baseColors.amber,
    background: alpha(baseColors.amber, 0.16),
    threshold: "100%",
    icon: "Block",
  },
  limitBreached: {
    meaning: "Risk threshold exceeded",
    usage: "Critical alerts, position warnings",
    color: baseColors.red,
    background: alpha(baseColors.red, 0.12),
    threshold: ">100%",
    icon: "Error",
  },
} as const;

/**
 * Volatility States
 */
export const volatilityStates = {
  low: {
    meaning: "Below-normal market movement",
    usage: "Calm market indicators",
    color: baseColors.green,
    vixRange: "0-15",
    label: "Low Volatility",
  },
  normal: {
    meaning: "Typical market movement",
    usage: "Normal market conditions",
    color: baseColors.blue,
    vixRange: "15-20",
    label: "Normal",
  },
  elevated: {
    meaning: "Above-normal price movement",
    usage: "Caution indicators, trading alerts",
    color: baseColors.amber,
    vixRange: "20-30",
    label: "Elevated",
  },
  high: {
    meaning: "Significant market stress",
    usage: "High alert, position review",
    color: baseColors.amber,
    vixRange: "30-40",
    label: "High Volatility",
  },
  extreme: {
    meaning: "Crisis-level market movement",
    usage: "Emergency indicators, circuit breakers",
    color: baseColors.red,
    vixRange: ">40",
    label: "Extreme",
  },
} as const;

/**
 * Position Risk States
 */
export const positionRisk = {
  safe: {
    meaning: "Position well within risk parameters",
    usage: "Green-light positions",
    color: baseColors.green,
    action: "none",
  },
  watch: {
    meaning: "Position requires monitoring",
    usage: "Watchlist items, positions to monitor",
    color: baseColors.blue,
    action: "monitor",
  },
  caution: {
    meaning: "Position showing warning signs",
    usage: "Review candidates, hedge evaluation",
    color: baseColors.amber,
    action: "review",
  },
  danger: {
    meaning: "Position at high risk",
    usage: "Immediate review required",
    color: baseColors.red,
    action: "immediate_review",
  },
  critical: {
    meaning: "Position requires immediate action",
    usage: "Exit candidates, loss mitigation",
    color: baseColors.red,
    action: "immediate_action",
  },
} as const;

/**
 * Concentration Risk
 */
export const concentrationRisk = {
  diversified: {
    meaning: "Well-distributed across assets/sectors",
    usage: "Portfolio health indicators",
    color: baseColors.green,
    label: "Diversified",
  },
  moderate: {
    meaning: "Some concentration, acceptable",
    usage: "Standard portfolio states",
    color: baseColors.blue,
    label: "Moderate",
  },
  concentrated: {
    meaning: "Significant position concentration",
    usage: "Concentration warnings",
    color: baseColors.amber,
    label: "Concentrated",
  },
  highlyConcentrated: {
    meaning: "Excessive concentration risk",
    usage: "Rebalancing recommendations",
    color: baseColors.red,
    label: "Highly Concentrated",
  },
} as const;

// Type exports
export type RiskExposureLevel = keyof typeof riskExposure;
export type VolatilityState = keyof typeof volatilityStates;
export type PositionRiskState = keyof typeof positionRisk;
export type ConcentrationRiskState = keyof typeof concentrationRisk;
