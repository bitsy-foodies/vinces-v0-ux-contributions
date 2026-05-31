"use client";

/**
 * AccountExpansionPanel - Expandable detail view for account positions
 *
 * Contains:
 * - Exposure summary cards (Position Market Value, Cash, Computed Net Liq, Ledger Net Liq, Variance)
 * - View toggle (Grouped / Flat)
 * - Strategy Groups table
 * - Ungrouped Positions table
 */

import { useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  ToggleButtonGroup,
  ToggleButton,
  Chip,
  alpha,
} from "@mui/material";
import { nexusColors } from "@/theme/nexus-theme";
import {
  FinancialValue,
  VarianceIndicator,
} from "@/components/nexus-mui/data-display";
import type {
  LedgerAccount,
  AccountExposure,
  StrategyGroup,
  UngroupedPosition,
} from "../types";
import { StrategyGroupsTable } from "./strategy-groups-table";
import { UngroupedPositionsTable } from "./ungrouped-positions-table";

interface AccountExpansionPanelProps {
  account: LedgerAccount;
  exposure: AccountExposure;
  strategyGroups: StrategyGroup[];
  ungroupedPositions: UngroupedPosition[];
}

type ViewMode = "grouped" | "flat";

export function AccountExpansionPanel({
  account,
  exposure,
  strategyGroups,
  ungroupedPositions,
}: AccountExpansionPanelProps) {
  const [viewMode, setViewMode] = useState<ViewMode>("grouped");

  return (
    <Box
      sx={{
        p: 2,
        bgcolor: nexusColors.background.default,
        borderTop: 1,
        borderColor: "divider",
      }}
    >
      {/* Header with cash indicator */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          mb: 2,
        }}
      >
        <Box>
          <Typography
            variant="subtitle1"
            sx={{ fontWeight: 600, color: nexusColors.text.primary }}
          >
            Account-Scoped Exposure
          </Typography>
          <Typography variant="caption" sx={{ color: nexusColors.text.tertiary }}>
            Strategy and inventory detail for {account.custodian} {account.name},{" "}
            without leaving the custody/account container view.
          </Typography>
        </Box>
        <Chip
          label={`Ledger cash $${exposure.cash.toLocaleString(undefined, {
            minimumFractionDigits: 2,
          })}`}
          variant="outlined"
          size="small"
          sx={{
            borderColor: nexusColors.border.subtle,
            color: nexusColors.text.secondary,
          }}
        />
      </Box>

      {/* Exposure Summary Cards */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(5, 1fr)",
          gap: 2,
          mb: 3,
        }}
      >
        <ExposureCard
          label="Position Market Value"
          value={exposure.positionMarketValue}
        />
        <ExposureCard label="Cash" value={exposure.cash} />
        <ExposureCard label="Computed Net Liq" value={exposure.computedNetLiq} />
        <ExposureCard label="Ledger Net Liq" value={exposure.ledgerNetLiq} />
        <ExposureCard
          label="Variance"
          value={exposure.variance}
          isVariance
          description="Computed net liq minus ledger net liq"
        />
      </Box>

      {/* View Toggle */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          mb: 2,
          borderBottom: 1,
          borderColor: "divider",
          pb: 1,
        }}
      >
        <ToggleButtonGroup
          value={viewMode}
          exclusive
          onChange={(_, value) => value && setViewMode(value)}
          size="small"
          sx={{
            "& .MuiToggleButton-root": {
              textTransform: "none",
              px: 3,
              py: 0.5,
              fontSize: "0.875rem",
            },
          }}
        >
          <ToggleButton value="grouped">Grouped View</ToggleButton>
          <ToggleButton value="flat">Flat View</ToggleButton>
        </ToggleButtonGroup>
      </Box>

      {viewMode === "grouped" ? (
        <>
          {/* Strategy Groups Section */}
          {strategyGroups.length > 0 && (
            <Box sx={{ mb: 3 }}>
              <Typography
                variant="subtitle2"
                sx={{
                  fontWeight: 600,
                  color: nexusColors.text.primary,
                  mb: 0.5,
                }}
              >
                Strategy Groups
              </Typography>
              <Typography
                variant="caption"
                sx={{ color: nexusColors.text.tertiary, display: "block", mb: 1 }}
              >
                Intentional structures and option postures with grouped risk and
                performance.
              </Typography>
              <StrategyGroupsTable groups={strategyGroups} />
            </Box>
          )}

          {/* Ungrouped Positions Section */}
          {ungroupedPositions.length > 0 && (
            <Box>
              <Typography
                variant="subtitle2"
                sx={{
                  fontWeight: 600,
                  color: nexusColors.text.primary,
                  mb: 0.5,
                }}
              >
                Ungrouped Positions
              </Typography>
              <Typography
                variant="caption"
                sx={{ color: nexusColors.text.tertiary, display: "block", mb: 1 }}
              >
                Standalone holdings across equities, ETFs, and fixed income that
                are not currently paired into a strategy structure.
              </Typography>
              <UngroupedPositionsTable positions={ungroupedPositions} />
            </Box>
          )}

          {/* Empty state */}
          {strategyGroups.length === 0 && ungroupedPositions.length === 0 && (
            <Box
              sx={{
                py: 4,
                textAlign: "center",
                color: nexusColors.text.tertiary,
              }}
            >
              <Typography variant="body2">
                No positions found in this account.
              </Typography>
            </Box>
          )}

          {/* Footer note */}
          <Typography
            variant="caption"
            sx={{
              display: "block",
              mt: 2,
              color: nexusColors.text.tertiary,
              fontStyle: "italic",
            }}
          >
            Grouped View keeps true strategy rows separate from standalone
            positions. Expand a strategy row to inspect the linked raw position
            inventory.
          </Typography>
        </>
      ) : (
        <Box
          sx={{
            py: 4,
            textAlign: "center",
            color: nexusColors.text.tertiary,
          }}
        >
          <Typography variant="body2">
            Flat view shows all positions in a single list without grouping.
          </Typography>
          <Typography variant="caption">
            (Implementation pending - will combine all positions)
          </Typography>
        </Box>
      )}
    </Box>
  );
}

/**
 * Exposure summary card
 */
interface ExposureCardProps {
  label: string;
  value: number;
  isVariance?: boolean;
  description?: string;
}

function ExposureCard({
  label,
  value,
  isVariance = false,
  description,
}: ExposureCardProps) {
  return (
    <Card
      variant="outlined"
      sx={{
        bgcolor: nexusColors.background.paper,
        borderColor: nexusColors.border.subtle,
      }}
    >
      <CardContent sx={{ p: 1.5, "&:last-child": { pb: 1.5 } }}>
        <Typography
          variant="caption"
          sx={{
            color: nexusColors.text.tertiary,
            display: "block",
            mb: 0.5,
          }}
        >
          {label}
        </Typography>
        {isVariance ? (
          <VarianceIndicator
            variance={value}
            size="medium"
            explanation={description}
          />
        ) : (
          <Typography
            variant="h6"
            sx={{
              fontWeight: 600,
              fontVariantNumeric: "tabular-nums",
              color: nexusColors.text.primary,
            }}
          >
            ${value.toLocaleString(undefined, { minimumFractionDigits: 2 })}
          </Typography>
        )}
        {description && !isVariance && (
          <Typography
            variant="caption"
            sx={{ color: nexusColors.text.tertiary, fontSize: "0.625rem" }}
          >
            {description}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
}

export default AccountExpansionPanel;
