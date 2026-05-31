"use client";

/**
 * FinancialValue - Displays monetary values with semantic coloring
 *
 * Automatically colors positive (green) and negative (red) values.
 * Supports magnitude indicators for visual weight on significant values.
 *
 * @see NEXUS_SEMANTIC_DESIGN_SYSTEM.md for design rationale
 */

import { Box, Typography, Tooltip } from "@mui/material";
import { TrendingUp, TrendingDown, TrendingFlat } from "@mui/icons-material";
import { nexusColors } from "@/theme/nexus-theme";

interface FinancialValueProps {
  /** The numeric value to display */
  value: number;
  /** Currency symbol (default: $) */
  currency?: string;
  /** Number of decimal places */
  decimals?: number;
  /** Whether to show +/- prefix */
  showSign?: boolean;
  /** Show magnitude indicator (arrow) for significant values */
  showMagnitude?: boolean;
  /** Threshold for "significant" magnitude (default: 1000) */
  magnitudeThreshold?: number;
  /** Size variant */
  size?: "small" | "medium" | "large";
  /** Override the automatic coloring */
  colorOverride?: string;
  /** Show as percentage instead of currency */
  asPercentage?: boolean;
  /** Tooltip content */
  tooltip?: string;
  /** Align text */
  align?: "left" | "right" | "center";
  /** Show zero values as dashed */
  dashOnZero?: boolean;
}

export function FinancialValue({
  value,
  currency = "$",
  decimals = 2,
  showSign = false,
  showMagnitude = false,
  magnitudeThreshold = 1000,
  size = "medium",
  colorOverride,
  asPercentage = false,
  tooltip,
  align = "right",
  dashOnZero = false,
}: FinancialValueProps) {
  // Determine color based on value
  const getColor = () => {
    if (colorOverride) return colorOverride;
    if (value > 0) return nexusColors.success.main;
    if (value < 0) return nexusColors.error.main;
    return nexusColors.text.secondary;
  };

  // Determine magnitude (significant value)
  const isSignificant = Math.abs(value) >= magnitudeThreshold;
  const getMagnitudeIcon = () => {
    if (!showMagnitude || !isSignificant) return null;
    if (value > 0) return <TrendingUp sx={{ fontSize: "inherit" }} />;
    if (value < 0) return <TrendingDown sx={{ fontSize: "inherit" }} />;
    return <TrendingFlat sx={{ fontSize: "inherit" }} />;
  };

  // Format the value
  const formatValue = () => {
    if (dashOnZero && value === 0) return "—";

    const absValue = Math.abs(value);
    const formatted = asPercentage
      ? `${absValue.toFixed(decimals)}%`
      : `${currency}${absValue.toLocaleString(undefined, {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        })}`;

    if (showSign && value !== 0) {
      return value > 0 ? `+${formatted}` : `-${formatted}`;
    }

    return value < 0 ? `-${formatted}` : formatted;
  };

  // Size mappings
  const sizeMap = {
    small: {
      fontSize: "0.75rem",
      fontWeight: 500,
      iconSize: 12,
    },
    medium: {
      fontSize: "0.875rem",
      fontWeight: 500,
      iconSize: 14,
    },
    large: {
      fontSize: "1rem",
      fontWeight: 600,
      iconSize: 16,
    },
  };

  const config = sizeMap[size];
  const color = getColor();

  const content = (
    <Box
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: 0.5,
        justifyContent: align === "right" ? "flex-end" : align === "center" ? "center" : "flex-start",
      }}
    >
      {getMagnitudeIcon()}
      <Typography
        component="span"
        sx={{
          fontSize: config.fontSize,
          fontWeight: isSignificant ? 600 : config.fontWeight,
          fontVariantNumeric: "tabular-nums",
          color,
          lineHeight: 1.2,
        }}
      >
        {formatValue()}
      </Typography>
    </Box>
  );

  if (tooltip) {
    return (
      <Tooltip title={tooltip} arrow placement="top">
        {content}
      </Tooltip>
    );
  }

  return content;
}

/**
 * Percentage change indicator
 */
interface PercentChangeProps {
  value: number;
  size?: "small" | "medium";
  showIcon?: boolean;
}

export function PercentChange({
  value,
  size = "small",
  showIcon = true,
}: PercentChangeProps) {
  const color =
    value > 0
      ? nexusColors.success.main
      : value < 0
        ? nexusColors.error.main
        : nexusColors.text.secondary;

  const fontSize = size === "small" ? "0.75rem" : "0.875rem";

  return (
    <Box
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: 0.25,
        color,
      }}
    >
      {showIcon && value !== 0 && (
        value > 0 ? (
          <TrendingUp sx={{ fontSize }} />
        ) : (
          <TrendingDown sx={{ fontSize }} />
        )
      )}
      <Typography
        component="span"
        sx={{
          fontSize,
          fontWeight: 500,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {value > 0 ? "+" : ""}
        {value.toFixed(2)}%
      </Typography>
    </Box>
  );
}

export default FinancialValue;
