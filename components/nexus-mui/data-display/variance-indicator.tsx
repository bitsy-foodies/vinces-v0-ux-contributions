"use client";

/**
 * VarianceIndicator - Displays variance between computed and ledger values
 *
 * Semantic states:
 * - Matched: Values align perfectly (green check)
 * - Minor variance: Small discrepancy (amber, informational)
 * - Major variance: Significant discrepancy requiring attention (red)
 *
 * @see NEXUS_SEMANTIC_DESIGN_SYSTEM.md for design rationale
 */

import { Box, Tooltip, Typography, alpha } from "@mui/material";
import { Check, Warning, Error as ErrorIcon } from "@mui/icons-material";
import { nexusColors } from "@/theme/nexus-theme";

interface VarianceIndicatorProps {
  /** The variance amount */
  variance: number;
  /** Threshold for "minor" variance (default: $10) */
  minorThreshold?: number;
  /** Threshold for "major" variance (default: $100) */
  majorThreshold?: number;
  /** Currency symbol */
  currency?: string;
  /** Show the variance amount */
  showAmount?: boolean;
  /** Size variant */
  size?: "small" | "medium";
  /** Optional explanation text */
  explanation?: string;
}

type VarianceState = "matched" | "minor" | "major";

export function VarianceIndicator({
  variance,
  minorThreshold = 10,
  majorThreshold = 100,
  currency = "$",
  showAmount = true,
  size = "small",
  explanation,
}: VarianceIndicatorProps) {
  // Determine variance state
  const getState = (): VarianceState => {
    const absVariance = Math.abs(variance);
    if (absVariance < minorThreshold) return "matched";
    if (absVariance < majorThreshold) return "minor";
    return "major";
  };

  const state = getState();

  const stateConfig = {
    matched: {
      color: nexusColors.success.main,
      background: alpha(nexusColors.success.main, 0.12),
      icon: Check,
      label: "Matched",
    },
    minor: {
      color: nexusColors.warning.main,
      background: alpha(nexusColors.warning.main, 0.12),
      icon: Warning,
      label: "Minor Variance",
    },
    major: {
      color: nexusColors.error.main,
      background: alpha(nexusColors.error.main, 0.12),
      icon: ErrorIcon,
      label: "Variance",
    },
  };

  const config = stateConfig[state];
  const Icon = config.icon;
  const iconSize = size === "small" ? 14 : 16;
  const fontSize = size === "small" ? "0.75rem" : "0.875rem";

  // Format variance amount
  const formatVariance = () => {
    const absValue = Math.abs(variance);
    const formatted = `${currency}${absValue.toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
    return variance < 0 ? `-${formatted}` : formatted;
  };

  const tooltipContent = (
    <Box sx={{ p: 0.5 }}>
      <Typography variant="caption" sx={{ fontWeight: 600 }}>
        {config.label}
      </Typography>
      {state !== "matched" && (
        <Typography variant="caption" display="block" color="text.secondary">
          Variance: {formatVariance()}
        </Typography>
      )}
      {explanation && (
        <Typography
          variant="caption"
          display="block"
          color="text.secondary"
          sx={{ mt: 0.5 }}
        >
          {explanation}
        </Typography>
      )}
    </Box>
  );

  return (
    <Tooltip title={tooltipContent} arrow placement="top">
      <Box
        sx={{
          display: "inline-flex",
          alignItems: "center",
          gap: 0.5,
          px: 0.75,
          py: 0.25,
          borderRadius: 0.5,
          bgcolor: config.background,
          color: config.color,
        }}
      >
        <Icon sx={{ fontSize: iconSize }} />
        {showAmount && state !== "matched" ? (
          <Typography
            variant="caption"
            sx={{
              fontSize,
              fontWeight: 500,
              fontVariantNumeric: "tabular-nums",
              textTransform: state === "major" ? "uppercase" : "none",
            }}
          >
            {formatVariance()}
          </Typography>
        ) : (
          <Typography
            variant="caption"
            sx={{ fontSize, fontWeight: 500 }}
          >
            {config.label}
          </Typography>
        )}
      </Box>
    </Tooltip>
  );
}

/**
 * Simple matched/variance badge for tight spaces
 */
interface VarianceBadgeProps {
  isMatched: boolean;
  size?: "small" | "medium";
}

export function VarianceBadge({ isMatched, size = "small" }: VarianceBadgeProps) {
  const iconSize = size === "small" ? 14 : 16;

  if (isMatched) {
    return (
      <Tooltip title="Values match" arrow>
        <Box
          sx={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: iconSize + 6,
            height: iconSize + 6,
            borderRadius: "50%",
            bgcolor: alpha(nexusColors.success.main, 0.12),
            color: nexusColors.success.main,
          }}
        >
          <Check sx={{ fontSize: iconSize }} />
        </Box>
      </Tooltip>
    );
  }

  return (
    <Tooltip title="Variance detected" arrow>
      <Box
        sx={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: iconSize + 6,
          height: iconSize + 6,
          borderRadius: "50%",
          bgcolor: alpha(nexusColors.warning.main, 0.12),
          color: nexusColors.warning.main,
        }}
      >
        <Warning sx={{ fontSize: iconSize }} />
      </Box>
    </Tooltip>
  );
}

export default VarianceIndicator;
