"use client";

/**
 * StrategyGroupsTable - Compact table for option strategy groups
 */

import { Box, Typography, Chip, IconButton, alpha } from "@mui/material";
import { Add } from "@mui/icons-material";
import { nexusColors } from "@/theme/nexus-theme";
import {
  FinancialValue,
  FreshnessIndicator,
} from "@/components/nexus-mui/data-display";
import type { StrategyGroup } from "../types";

interface StrategyGroupsTableProps {
  groups: StrategyGroup[];
}

export function StrategyGroupsTable({ groups }: StrategyGroupsTableProps) {
  return (
    <Box
      sx={{
        border: 1,
        borderColor: nexusColors.border.subtle,
        borderRadius: 1,
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns:
            "32px 180px 80px 100px 90px 100px 90px 90px 90px 60px 80px 80px",
          gap: 1,
          px: 1.5,
          py: 1,
          bgcolor: alpha(nexusColors.background.elevated, 0.5),
          borderBottom: 1,
          borderColor: nexusColors.border.subtle,
        }}
      >
        <Box /> {/* Expand column */}
        <HeaderCell>Group Name</HeaderCell>
        <HeaderCell>Underlying</HeaderCell>
        <HeaderCell>Strategy Type</HeaderCell>
        <HeaderCell align="right">Quantity</HeaderCell>
        <HeaderCell align="right">Market Value</HeaderCell>
        <HeaderCell align="right">Unrealized P/L</HeaderCell>
        <HeaderCell align="right">Max Profit</HeaderCell>
        <HeaderCell align="right">Max Loss</HeaderCell>
        <HeaderCell align="right">Breakeven</HeaderCell>
        <HeaderCell align="right">DTE</HeaderCell>
        <HeaderCell>Quote Freshness</HeaderCell>
        <HeaderCell>Status</HeaderCell>
      </Box>

      {/* Rows */}
      {groups.map((group) => (
        <Box
          key={group.id}
          sx={{
            display: "grid",
            gridTemplateColumns:
              "32px 180px 80px 100px 90px 100px 90px 90px 90px 60px 80px 80px",
            gap: 1,
            px: 1.5,
            py: 1,
            alignItems: "center",
            borderBottom: 1,
            borderColor: alpha(nexusColors.border.subtle, 0.5),
            "&:last-child": {
              borderBottom: "none",
            },
            "&:hover": {
              bgcolor: alpha(nexusColors.primary.main, 0.04),
            },
          }}
        >
          {/* Expand button */}
          <IconButton size="small" sx={{ p: 0.25 }}>
            <Add sx={{ fontSize: 16, color: nexusColors.text.tertiary }} />
          </IconButton>

          {/* Group name */}
          <Box>
            <Typography variant="body2" sx={{ fontWeight: 500 }}>
              {group.name}
            </Typography>
            <Typography
              variant="caption"
              sx={{ color: nexusColors.text.tertiary }}
            >
              {group.legs} leg · {group.positionCount} position
            </Typography>
          </Box>

          {/* Underlying */}
          <Typography variant="body2" sx={{ color: nexusColors.text.secondary }}>
            {group.underlying}
          </Typography>

          {/* Strategy type */}
          <Typography variant="body2" sx={{ color: nexusColors.text.secondary }}>
            {group.strategyType}
          </Typography>

          {/* Quantity */}
          <Typography
            variant="body2"
            sx={{
              textAlign: "right",
              fontVariantNumeric: "tabular-nums",
              color: nexusColors.text.secondary,
            }}
          >
            {group.quantity}
          </Typography>

          {/* Market Value */}
          <Box sx={{ textAlign: "right" }}>
            <FinancialValue
              value={group.marketValue}
              colorOverride={nexusColors.text.primary}
            />
          </Box>

          {/* Unrealized P/L */}
          <Box sx={{ textAlign: "right" }}>
            <FinancialValue value={group.unrealizedPL} showSign />
          </Box>

          {/* Max Profit */}
          <Typography
            variant="body2"
            sx={{
              textAlign: "right",
              fontVariantNumeric: "tabular-nums",
              color: nexusColors.text.secondary,
            }}
          >
            {group.maxProfit === null
              ? "—"
              : `$${group.maxProfit.toLocaleString()}`}
          </Typography>

          {/* Max Loss */}
          <Typography
            variant="body2"
            sx={{
              textAlign: "right",
              fontVariantNumeric: "tabular-nums",
              color: nexusColors.text.secondary,
            }}
          >
            {group.maxLoss === null
              ? "—"
              : `$${group.maxLoss.toLocaleString()}`}
          </Typography>

          {/* Breakeven */}
          <Typography
            variant="body2"
            sx={{
              textAlign: "right",
              fontVariantNumeric: "tabular-nums",
              color: nexusColors.text.secondary,
            }}
          >
            ${group.breakeven.toFixed(2)}
          </Typography>

          {/* DTE */}
          <Typography
            variant="body2"
            sx={{
              textAlign: "right",
              fontVariantNumeric: "tabular-nums",
              color: nexusColors.text.secondary,
            }}
          >
            {group.dte}d
          </Typography>

          {/* Quote Freshness */}
          <FreshnessIndicator ageMinutes={group.quoteFreshnessMinutes} />

          {/* Status */}
          <StatusChip status={group.status} />
        </Box>
      ))}

      {/* Footer */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          p: 1,
          bgcolor: alpha(nexusColors.background.elevated, 0.3),
        }}
      >
        <Typography variant="caption" color="text.secondary">
          Total Rows: {groups.length}
        </Typography>
      </Box>
    </Box>
  );
}

function HeaderCell({
  children,
  align = "left",
}: {
  children: React.ReactNode;
  align?: "left" | "right" | "center";
}) {
  return (
    <Typography
      variant="caption"
      sx={{
        fontWeight: 600,
        color: nexusColors.text.tertiary,
        textAlign: align,
        fontSize: "0.6875rem",
      }}
    >
      {children}
    </Typography>
  );
}

function StatusChip({ status }: { status: StrategyGroup["status"] }) {
  const config = {
    matched: {
      label: "Matched",
      color: nexusColors.success.main,
      bgcolor: alpha(nexusColors.success.main, 0.12),
    },
    unmatched: {
      label: "Unmatched",
      color: nexusColors.warning.main,
      bgcolor: alpha(nexusColors.warning.main, 0.12),
    },
    partial: {
      label: "Partial",
      color: nexusColors.info.main,
      bgcolor: alpha(nexusColors.info.main, 0.12),
    },
  };

  const c = config[status];

  return (
    <Chip
      label={c.label}
      size="small"
      sx={{
        height: 20,
        fontSize: "0.625rem",
        fontWeight: 600,
        bgcolor: c.bgcolor,
        color: c.color,
        border: "none",
      }}
    />
  );
}

export default StrategyGroupsTable;
