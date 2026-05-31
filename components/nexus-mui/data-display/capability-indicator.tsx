"use client";

/**
 * CapabilityIndicator - Account capability/feature indicators
 *
 * Displays account trading permissions, governance flags, and allocation status.
 * Uses icons with tooltips for a compact, scannable representation.
 *
 * Design rationale:
 * - Trading permissions (EQ, MRG, OPT, SS) use neutral icons - these are capabilities
 * - Governance flags (MAN) use amber - operational constraint requiring attention
 * - Capital allocation (DEP) uses green outline - positive inclusion flag
 *
 * @see NEXUS_SEMANTIC_DESIGN_SYSTEM.md for design rationale
 */

import { Box, Tooltip, Chip, alpha } from "@mui/material";
import {
  ShowChart, // Equity
  AccountBalance, // Margin
  Layers, // Options
  TrendingDown, // Short Selling
  PanTool, // Manual Approval
  Savings, // Deployable Capital
} from "@mui/icons-material";
import { nexusColors } from "@/theme/nexus-theme";

/**
 * Account capabilities structure
 */
export interface AccountCapabilities {
  /** Equity trading enabled */
  equity?: boolean;
  /** Margin trading enabled */
  margin?: boolean;
  /** Options trading level (0 = disabled, 1-4 = levels) */
  optionsLevel?: number;
  /** Short selling enabled */
  shortSelling?: boolean;
  /** Manual approval required for trades */
  manualApproval?: boolean;
  /** Included in deployable capital calculations */
  deployableCapital?: boolean;
}

interface CapabilityIndicatorProps {
  capabilities: AccountCapabilities;
  /** Display mode */
  variant?: "icons" | "chips" | "compact";
  /** Size variant */
  size?: "small" | "medium";
  /** Show only enabled capabilities */
  hideDisabled?: boolean;
}

// Capability definitions
const capabilityConfig = {
  equity: {
    abbrev: "EQ",
    label: "Equity Trading",
    description: "Can trade stocks and ETFs",
    icon: ShowChart,
    category: "trading" as const,
  },
  margin: {
    abbrev: "MRG",
    label: "Margin",
    description: "Margin trading enabled",
    icon: AccountBalance,
    category: "trading" as const,
  },
  options: {
    abbrev: "OPT",
    label: "Options",
    description: "Options trading enabled",
    icon: Layers,
    category: "trading" as const,
  },
  shortSelling: {
    abbrev: "SS",
    label: "Short Selling",
    description: "Can sell securities short",
    icon: TrendingDown,
    category: "trading" as const,
  },
  manualApproval: {
    abbrev: "MAN",
    label: "Manual Approval",
    description: "Trades require manual approval before execution",
    icon: PanTool,
    category: "governance" as const,
  },
  deployableCapital: {
    abbrev: "DEP",
    label: "Deployable Capital",
    description: "Included in deployable capital calculations",
    icon: Savings,
    category: "allocation" as const,
  },
};

// Color by category
const categoryColors = {
  trading: {
    color: nexusColors.text.secondary,
    background: alpha(nexusColors.text.secondary, 0.08),
  },
  governance: {
    color: nexusColors.warning.main,
    background: alpha(nexusColors.warning.main, 0.12),
  },
  allocation: {
    color: nexusColors.success.main,
    background: alpha(nexusColors.success.main, 0.12),
  },
};

export function CapabilityIndicator({
  capabilities,
  variant = "icons",
  size = "small",
  hideDisabled = true,
}: CapabilityIndicatorProps) {
  const iconSize = size === "small" ? 16 : 18;

  // Build list of enabled capabilities
  const enabledCapabilities: Array<{
    key: string;
    config: (typeof capabilityConfig)[keyof typeof capabilityConfig];
    extra?: string;
  }> = [];

  if (capabilities.equity) {
    enabledCapabilities.push({ key: "equity", config: capabilityConfig.equity });
  }
  if (capabilities.margin) {
    enabledCapabilities.push({ key: "margin", config: capabilityConfig.margin });
  }
  if (capabilities.optionsLevel && capabilities.optionsLevel > 0) {
    enabledCapabilities.push({
      key: "options",
      config: capabilityConfig.options,
      extra: `L${capabilities.optionsLevel}`,
    });
  }
  if (capabilities.shortSelling) {
    enabledCapabilities.push({
      key: "shortSelling",
      config: capabilityConfig.shortSelling,
    });
  }
  if (capabilities.manualApproval) {
    enabledCapabilities.push({
      key: "manualApproval",
      config: capabilityConfig.manualApproval,
    });
  }
  if (capabilities.deployableCapital) {
    enabledCapabilities.push({
      key: "deployableCapital",
      config: capabilityConfig.deployableCapital,
    });
  }

  if (variant === "icons") {
    return (
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 0.5,
          flexWrap: "nowrap",
        }}
      >
        {enabledCapabilities.map(({ key, config, extra }) => {
          const Icon = config.icon;
          const colors = categoryColors[config.category];

          return (
            <Tooltip
              key={key}
              title={
                <Box sx={{ p: 0.5 }}>
                  <Box sx={{ fontWeight: 600 }}>
                    {config.label}
                    {extra && ` (${extra})`}
                  </Box>
                  <Box sx={{ color: "text.secondary", fontSize: "0.75rem" }}>
                    {config.description}
                  </Box>
                </Box>
              }
              arrow
              placement="top"
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: iconSize + 8,
                  height: iconSize + 8,
                  borderRadius: 0.5,
                  bgcolor: colors.background,
                  color: colors.color,
                  cursor: "default",
                }}
              >
                <Icon sx={{ fontSize: iconSize }} />
              </Box>
            </Tooltip>
          );
        })}
      </Box>
    );
  }

  if (variant === "chips") {
    return (
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 0.5,
          flexWrap: "wrap",
        }}
      >
        {enabledCapabilities.map(({ key, config, extra }) => {
          const colors = categoryColors[config.category];

          return (
            <Tooltip
              key={key}
              title={config.description}
              arrow
              placement="top"
            >
              <Chip
                label={extra ? `${config.abbrev}${extra}` : config.abbrev}
                size="small"
                sx={{
                  height: size === "small" ? 20 : 24,
                  fontSize: size === "small" ? "0.625rem" : "0.75rem",
                  fontWeight: 600,
                  bgcolor: colors.background,
                  color: colors.color,
                  border: "none",
                  "& .MuiChip-label": {
                    px: 0.75,
                  },
                }}
              />
            </Tooltip>
          );
        })}
      </Box>
    );
  }

  // Compact variant - summary only
  const tradingCount = enabledCapabilities.filter(
    (c) => c.config.category === "trading"
  ).length;
  const hasGovernance = enabledCapabilities.some(
    (c) => c.config.category === "governance"
  );
  const hasAllocation = enabledCapabilities.some(
    (c) => c.config.category === "allocation"
  );

  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
      <Tooltip
        title={
          <Box>
            <Box sx={{ fontWeight: 600, mb: 0.5 }}>Trading Permissions</Box>
            {enabledCapabilities
              .filter((c) => c.config.category === "trading")
              .map((c) => (
                <Box key={c.key} sx={{ fontSize: "0.75rem" }}>
                  {c.config.label}
                  {c.extra && ` (${c.extra})`}
                </Box>
              ))}
          </Box>
        }
        arrow
      >
        <Chip
          label={`${tradingCount} trading`}
          size="small"
          sx={{
            height: 20,
            fontSize: "0.625rem",
            bgcolor: alpha(nexusColors.text.secondary, 0.08),
            color: nexusColors.text.secondary,
          }}
        />
      </Tooltip>

      {hasGovernance && (
        <Tooltip title="Manual approval required" arrow>
          <Chip
            icon={<PanTool sx={{ fontSize: 12 }} />}
            label="Manual"
            size="small"
            sx={{
              height: 20,
              fontSize: "0.625rem",
              bgcolor: alpha(nexusColors.warning.main, 0.12),
              color: nexusColors.warning.main,
              "& .MuiChip-icon": {
                color: "inherit",
              },
            }}
          />
        </Tooltip>
      )}

      {hasAllocation && (
        <Tooltip title="Included in deployable capital" arrow>
          <Chip
            icon={<Savings sx={{ fontSize: 12 }} />}
            label="DEP"
            size="small"
            sx={{
              height: 20,
              fontSize: "0.625rem",
              bgcolor: alpha(nexusColors.success.main, 0.12),
              color: nexusColors.success.main,
              "& .MuiChip-icon": {
                color: "inherit",
              },
            }}
          />
        </Tooltip>
      )}
    </Box>
  );
}

export default CapabilityIndicator;
