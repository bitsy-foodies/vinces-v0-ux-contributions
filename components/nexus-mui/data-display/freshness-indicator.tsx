"use client";

/**
 * FreshnessIndicator - Displays data freshness with semantic coloring
 *
 * Uses Nexus operational tokens for consistent freshness visualization.
 * Supports optional pulse animation for stale data to draw peripheral attention.
 *
 * @see NEXUS_SEMANTIC_DESIGN_SYSTEM.md for design rationale
 */

import { Box, Tooltip, Typography } from "@mui/material";
import { keyframes } from "@mui/material/styles";
import {
  dataFreshness,
  getFreshnessState,
  type DataFreshnessState,
} from "@/theme/tokens/operational";

const pulse = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
`;

interface FreshnessIndicatorProps {
  /** Age of the data in minutes */
  ageMinutes: number;
  /** Optional: Override the automatic state detection */
  state?: DataFreshnessState;
  /** Show the age label (e.g., "29m") */
  showLabel?: boolean;
  /** Size variant */
  size?: "small" | "medium";
  /** Optional tooltip content for additional context */
  tooltipContent?: React.ReactNode;
  /** Optional: source timestamp for tooltip */
  sourceUpdatedAt?: Date | string;
  /** Optional: market as-of timestamp for tooltip */
  marketAsOf?: Date | string;
}

export function FreshnessIndicator({
  ageMinutes,
  state: overrideState,
  showLabel = true,
  size = "small",
  tooltipContent,
  sourceUpdatedAt,
  marketAsOf,
}: FreshnessIndicatorProps) {
  const state = overrideState ?? getFreshnessState(ageMinutes);
  const config = dataFreshness[state];

  const dotSize = size === "small" ? 8 : 10;
  const fontSize = size === "small" ? "0.75rem" : "0.875rem";

  // Format age for display
  const formatAge = (minutes: number): string => {
    if (minutes < 60) return `${Math.round(minutes)}m`;
    if (minutes < 1440) return `${Math.round(minutes / 60)}h`;
    return `${Math.round(minutes / 1440)}d`;
  };

  // Format date for tooltip
  const formatTimestamp = (date: Date | string | undefined): string => {
    if (!date) return "—";
    const d = typeof date === "string" ? new Date(date) : date;
    return d.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  // Build tooltip content
  const defaultTooltip = (
    <Box sx={{ p: 0.5 }}>
      <Typography variant="caption" sx={{ fontWeight: 600 }}>
        Data Freshness: {config.label}
      </Typography>
      <Typography variant="caption" display="block" color="text.secondary">
        Age: {formatAge(ageMinutes)} ({Math.round(ageMinutes)} minutes)
      </Typography>
      {(sourceUpdatedAt || marketAsOf) && (
        <Box sx={{ mt: 0.5, pt: 0.5, borderTop: 1, borderColor: "divider" }}>
          {sourceUpdatedAt && (
            <Typography variant="caption" display="block" color="text.secondary">
              Source Updated: {formatTimestamp(sourceUpdatedAt)}
            </Typography>
          )}
          {marketAsOf && (
            <Typography variant="caption" display="block" color="text.secondary">
              Market As-Of: {formatTimestamp(marketAsOf)}
            </Typography>
          )}
        </Box>
      )}
    </Box>
  );

  const indicator = (
    <Box
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: 0.75,
      }}
    >
      {/* Colored dot */}
      <Box
        sx={{
          width: dotSize,
          height: dotSize,
          borderRadius: "50%",
          bgcolor: config.color,
          flexShrink: 0,
          ...(config.pulse && {
            animation: `${pulse} 2s ease-in-out infinite`,
          }),
        }}
      />

      {/* Age label */}
      {showLabel && (
        <Typography
          variant="caption"
          sx={{
            fontSize,
            color: config.color,
            fontWeight: 500,
            fontVariantNumeric: "tabular-nums",
            lineHeight: 1,
          }}
        >
          {formatAge(ageMinutes)}
        </Typography>
      )}
    </Box>
  );

  return (
    <Tooltip title={tooltipContent ?? defaultTooltip} arrow placement="top">
      {indicator}
    </Tooltip>
  );
}

/**
 * Dual Freshness Indicator for positions
 * Shows both Quote Freshness and Snapshot Freshness
 */
interface DualFreshnessIndicatorProps {
  quoteAgeMinutes: number;
  snapshotAgeMinutes: number;
  size?: "small" | "medium";
}

export function DualFreshnessIndicator({
  quoteAgeMinutes,
  snapshotAgeMinutes,
  size = "small",
}: DualFreshnessIndicatorProps) {
  return (
    <Box sx={{ display: "flex", gap: 1.5, alignItems: "center" }}>
      <FreshnessIndicator
        ageMinutes={quoteAgeMinutes}
        size={size}
        tooltipContent={
          <Box sx={{ p: 0.5 }}>
            <Typography variant="caption" sx={{ fontWeight: 600 }}>
              Quote Freshness
            </Typography>
            <Typography variant="caption" display="block" color="text.secondary">
              Market data age: {Math.round(quoteAgeMinutes)}m
            </Typography>
          </Box>
        }
      />
      <FreshnessIndicator
        ageMinutes={snapshotAgeMinutes}
        size={size}
        tooltipContent={
          <Box sx={{ p: 0.5 }}>
            <Typography variant="caption" sx={{ fontWeight: 600 }}>
              Snapshot Freshness
            </Typography>
            <Typography variant="caption" display="block" color="text.secondary">
              Position snapshot age: {Math.round(snapshotAgeMinutes)}m
            </Typography>
          </Box>
        }
      />
    </Box>
  );
}

export default FreshnessIndicator;
