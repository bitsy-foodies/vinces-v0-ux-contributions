"use client";

/**
 * UngroupedPositionsTable - Compact table for standalone positions
 */

import { Box, Typography, Chip, IconButton, alpha } from "@mui/material";
import { Add } from "@mui/icons-material";
import { nexusColors } from "@/theme/nexus-theme";
import {
  FinancialValue,
  DualFreshnessIndicator,
} from "@/components/nexus-mui/data-display";
import type { UngroupedPosition } from "../types";

interface UngroupedPositionsTableProps {
  positions: UngroupedPosition[];
}

// Position type display
const typeDisplay: Record<string, string> = {
  equity: "Equity",
  "fixed-income": "Fixed Income",
  option: "Option",
  etf: "ETF",
  "mutual-fund": "Mutual Fund",
  other: "Other",
};

export function UngroupedPositionsTable({
  positions,
}: UngroupedPositionsTableProps) {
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
            "32px 140px 100px 80px 90px 80px 80px 100px 100px 90px 90px",
          gap: 1,
          px: 1.5,
          py: 1,
          bgcolor: alpha(nexusColors.background.elevated, 0.5),
          borderBottom: 1,
          borderColor: nexusColors.border.subtle,
        }}
      >
        <Box /> {/* Expand column */}
        <HeaderCell>Instrument</HeaderCell>
        <HeaderCell>Type</HeaderCell>
        <HeaderCell align="right">Units</HeaderCell>
        <HeaderCell align="right">Face Value</HeaderCell>
        <HeaderCell align="right">Avg Cost</HeaderCell>
        <HeaderCell align="right">Mark</HeaderCell>
        <HeaderCell align="right">Market Value</HeaderCell>
        <HeaderCell align="right">Unrealized P/L</HeaderCell>
        <HeaderCell>Quote Freshness</HeaderCell>
        <HeaderCell>Snapshot Freshness</HeaderCell>
      </Box>

      {/* Rows */}
      {positions.map((position) => (
        <Box
          key={position.id}
          sx={{
            display: "grid",
            gridTemplateColumns:
              "32px 140px 100px 80px 90px 80px 80px 100px 100px 90px 90px",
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

          {/* Instrument */}
          <Box>
            <Typography variant="body2" sx={{ fontWeight: 500 }}>
              {position.instrument}
            </Typography>
            {position.tags && position.tags.length > 0 && (
              <Box sx={{ display: "flex", gap: 0.5, mt: 0.25, flexWrap: "wrap" }}>
                {position.tags.map((tag, i) => (
                  <Chip
                    key={i}
                    label={tag.label}
                    size="small"
                    sx={{
                      height: 16,
                      fontSize: "0.5625rem",
                      bgcolor: alpha(nexusColors.text.tertiary, 0.1),
                      color: nexusColors.text.tertiary,
                      "& .MuiChip-label": { px: 0.5 },
                    }}
                  />
                ))}
              </Box>
            )}
          </Box>

          {/* Type */}
          <Typography variant="body2" sx={{ color: nexusColors.text.secondary }}>
            {typeDisplay[position.type] || position.type}
          </Typography>

          {/* Units */}
          <Typography
            variant="body2"
            sx={{
              textAlign: "right",
              fontVariantNumeric: "tabular-nums",
              color: nexusColors.text.secondary,
            }}
          >
            {position.units}
          </Typography>

          {/* Face Value */}
          <Typography
            variant="body2"
            sx={{
              textAlign: "right",
              fontVariantNumeric: "tabular-nums",
              color: nexusColors.text.secondary,
            }}
          >
            {position.faceValue !== undefined
              ? `$${position.faceValue.toLocaleString()}`
              : "—"}
          </Typography>

          {/* Avg Cost */}
          <Typography
            variant="body2"
            sx={{
              textAlign: "right",
              fontVariantNumeric: "tabular-nums",
              color: nexusColors.text.secondary,
            }}
          >
            {position.avgCost.toFixed(3)}
          </Typography>

          {/* Mark */}
          <Typography
            variant="body2"
            sx={{
              textAlign: "right",
              fontVariantNumeric: "tabular-nums",
              color: nexusColors.text.secondary,
            }}
          >
            {position.mark.toFixed(3)}
          </Typography>

          {/* Market Value */}
          <Box sx={{ textAlign: "right" }}>
            <FinancialValue
              value={position.marketValue}
              colorOverride={nexusColors.text.primary}
            />
          </Box>

          {/* Unrealized P/L */}
          <Box sx={{ textAlign: "right" }}>
            <FinancialValue value={position.unrealizedPL} showSign />
          </Box>

          {/* Quote Freshness */}
          <FreshnessCell ageMinutes={position.quoteFreshnessMinutes} />

          {/* Snapshot Freshness */}
          <FreshnessCell ageMinutes={position.snapshotFreshnessMinutes} />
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
          Total Rows: {positions.length}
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

function FreshnessCell({ ageMinutes }: { ageMinutes: number }) {
  // Import here to avoid circular dependencies
  const { FreshnessIndicator } = require("@/components/nexus-mui/data-display");
  return <FreshnessIndicator ageMinutes={ageMinutes} size="small" />;
}

export default UngroupedPositionsTable;
