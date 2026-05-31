"use client";

/**
 * AccountsDataGrid - MUI DataGrid Community with expandable rows
 *
 * Features:
 * - Row expansion for account positions (custom implementation)
 * - Custom cell renderers for freshness, capabilities, financial values
 * - Sorting and filtering
 */

import { useState, useMemo, Fragment } from "react";
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  IconButton,
  Typography,
  Collapse,
  alpha,
} from "@mui/material";
import { Edit, ExpandMore, ExpandLess, KeyboardArrowDown, KeyboardArrowRight } from "@mui/icons-material";
import {
  FreshnessIndicator,
  FinancialValue,
  CapabilityIndicator,
} from "@/components/nexus-mui/data-display";
import { nexusColors } from "@/theme/nexus-theme";
import type { LedgerAccount, AccountExposure, StrategyGroup, UngroupedPosition } from "../types";
import { AccountExpansionPanel } from "./account-expansion-panel";

// Helper to calculate age in minutes
const getAgeMinutes = (date: Date): number => {
  return (Date.now() - date.getTime()) / (1000 * 60);
};

// Tax treatment display
const taxTreatmentDisplay: Record<string, string> = {
  taxable: "Taxable",
  "tax-deferred": "Tax-Deferred",
  "tax-free": "Tax-Free",
  unknown: "Unknown",
};

// Margin type display
const marginTypeDisplay: Record<string, string> = {
  cash: "None",
  "reg-t": "Reg T",
  "portfolio-margin": "Portfolio",
  unknown: "Unknown",
};

// Format currency for display
const formatCurrency = (value: number | null | undefined): string => {
  if (value === null || value === undefined) return "—";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
};

type SortDirection = "asc" | "desc";
type SortField = "name" | "netLiq" | "cash" | "buyingPower" | "freshness";

interface AccountsDataGridProps {
  accounts: LedgerAccount[];
  expandedAccounts: Set<string>;
  onToggleExpanded: (accountId: string) => void;
  getExposure: (accountId: string) => AccountExposure;
  getStrategyGroups: (accountId: string) => StrategyGroup[];
  getUngroupedPositions: (accountId: string) => UngroupedPosition[];
  onEditAccount?: (accountId: string) => void;
}

export function AccountsDataGrid({
  accounts,
  expandedAccounts,
  onToggleExpanded,
  getExposure,
  getStrategyGroups,
  getUngroupedPositions,
  onEditAccount,
}: AccountsDataGridProps) {
  const [sortField, setSortField] = useState<SortField>("name");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const sortedAccounts = useMemo(() => {
    return [...accounts].sort((a, b) => {
      let comparison = 0;
      switch (sortField) {
        case "name":
          comparison = `${a.custodian} ${a.name}`.localeCompare(`${b.custodian} ${b.name}`);
          break;
        case "netLiq":
          comparison = (a.netLiq || 0) - (b.netLiq || 0);
          break;
        case "cash":
          comparison = (a.cash || 0) - (b.cash || 0);
          break;
        case "buyingPower":
          comparison = (a.buyingPower || 0) - (b.buyingPower || 0);
          break;
        case "freshness":
          comparison = getAgeMinutes(a.snapshotObservedAt) - getAgeMinutes(b.snapshotObservedAt);
          break;
      }
      return sortDirection === "asc" ? comparison : -comparison;
    });
  }, [accounts, sortField, sortDirection]);

  // Common cell styles
  const cellSx = {
    py: 1.5,
    px: 2,
    borderColor: alpha(nexusColors.border.subtle, 0.5),
    "&:first-of-type": { pl: 1 },
  };

  const headerCellSx = {
    ...cellSx,
    bgcolor: alpha(nexusColors.background.elevated, 0.5),
    fontWeight: 600,
    fontSize: "0.75rem",
    color: nexusColors.text.secondary,
    whiteSpace: "nowrap",
  };

  return (
    <Box
      sx={{
        flex: 1,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <TableContainer
        sx={{
          flex: 1,
          bgcolor: nexusColors.background.paper,
          borderRadius: 1,
          border: 1,
          borderColor: nexusColors.border.subtle,
        }}
      >
        <Table stickyHeader size="small">
          <TableHead>
            <TableRow>
              {/* Expand column */}
              <TableCell sx={{ ...headerCellSx, width: 40, p: 0.5 }} />
              
              {/* Account */}
              <TableCell sx={headerCellSx}>
                <TableSortLabel
                  active={sortField === "name"}
                  direction={sortField === "name" ? sortDirection : "asc"}
                  onClick={() => handleSort("name")}
                >
                  Account
                </TableSortLabel>
              </TableCell>

              {/* Tax */}
              <TableCell sx={{ ...headerCellSx, width: 100 }}>Tax</TableCell>

              {/* Margin */}
              <TableCell sx={{ ...headerCellSx, width: 100 }}>Margin</TableCell>

              {/* Net Liq */}
              <TableCell sx={{ ...headerCellSx, width: 120 }} align="right">
                <TableSortLabel
                  active={sortField === "netLiq"}
                  direction={sortField === "netLiq" ? sortDirection : "asc"}
                  onClick={() => handleSort("netLiq")}
                >
                  Net Liq
                </TableSortLabel>
              </TableCell>

              {/* Cash */}
              <TableCell sx={{ ...headerCellSx, width: 110 }} align="right">
                <TableSortLabel
                  active={sortField === "cash"}
                  direction={sortField === "cash" ? sortDirection : "asc"}
                  onClick={() => handleSort("cash")}
                >
                  Cash
                </TableSortLabel>
              </TableCell>

              {/* Buying Power */}
              <TableCell sx={{ ...headerCellSx, width: 120 }} align="right">
                <TableSortLabel
                  active={sortField === "buyingPower"}
                  direction={sortField === "buyingPower" ? sortDirection : "asc"}
                  onClick={() => handleSort("buyingPower")}
                >
                  Buying Power
                </TableSortLabel>
              </TableCell>

              {/* Freshness */}
              <TableCell sx={{ ...headerCellSx, width: 90 }}>
                <TableSortLabel
                  active={sortField === "freshness"}
                  direction={sortField === "freshness" ? sortDirection : "asc"}
                  onClick={() => handleSort("freshness")}
                >
                  Freshness
                </TableSortLabel>
              </TableCell>

              {/* Capabilities */}
              <TableCell sx={{ ...headerCellSx, width: 180 }}>Capabilities</TableCell>

              {/* Actions */}
              <TableCell sx={{ ...headerCellSx, width: 70 }} align="center">
                Actions
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {sortedAccounts.map((account) => {
              const isExpanded = expandedAccounts.has(account.id);
              const ageMinutes = getAgeMinutes(account.snapshotObservedAt);
              const hasData = account.netLiq !== 0 || account.cash !== 0;

              return (
                <Fragment key={account.id}>
                  {/* Main account row */}
                  <TableRow
                    hover
                    sx={{
                      cursor: "pointer",
                      "&:hover": {
                        bgcolor: alpha(nexusColors.primary.main, 0.04),
                      },
                      ...(isExpanded && {
                        bgcolor: alpha(nexusColors.primary.main, 0.02),
                      }),
                    }}
                    onClick={() => onToggleExpanded(account.id)}
                  >
                    {/* Expand toggle */}
                    <TableCell sx={{ ...cellSx, p: 0.5 }}>
                      <IconButton size="small" sx={{ p: 0.5 }}>
                        {isExpanded ? (
                          <KeyboardArrowDown sx={{ fontSize: 20 }} />
                        ) : (
                          <KeyboardArrowRight sx={{ fontSize: 20 }} />
                        )}
                      </IconButton>
                    </TableCell>

                    {/* Account name */}
                    <TableCell sx={cellSx}>
                      <Typography
                        variant="body2"
                        sx={{ fontWeight: 500, color: nexusColors.text.primary }}
                      >
                        {account.custodian} {account.name}
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{ color: nexusColors.text.tertiary }}
                      >
                        {account.owner} · {account.accountNumber}
                      </Typography>
                    </TableCell>

                    {/* Tax */}
                    <TableCell sx={cellSx}>
                      <Typography variant="body2" sx={{ color: nexusColors.text.secondary }}>
                        {taxTreatmentDisplay[account.taxTreatment] || account.taxTreatment}
                      </Typography>
                    </TableCell>

                    {/* Margin */}
                    <TableCell sx={cellSx}>
                      <Typography variant="body2" sx={{ color: nexusColors.text.secondary }}>
                        {marginTypeDisplay[account.marginType] || account.marginType}
                      </Typography>
                    </TableCell>

                    {/* Net Liq */}
                    <TableCell sx={cellSx} align="right">
                      <FinancialValue
                        value={account.netLiq}
                        colorOverride={nexusColors.text.primary}
                        dashOnZero
                      />
                    </TableCell>

                    {/* Cash */}
                    <TableCell sx={cellSx} align="right">
                      <FinancialValue
                        value={account.cash}
                        colorOverride={nexusColors.text.secondary}
                        dashOnZero
                      />
                    </TableCell>

                    {/* Buying Power */}
                    <TableCell sx={cellSx} align="right">
                      <FinancialValue
                        value={account.buyingPower}
                        colorOverride={nexusColors.text.secondary}
                        dashOnZero
                      />
                    </TableCell>

                    {/* Freshness */}
                    <TableCell sx={cellSx}>
                      {hasData ? (
                        <FreshnessIndicator
                          ageMinutes={ageMinutes}
                          sourceUpdatedAt={account.sourceUpdatedAt}
                          marketAsOf={account.marketAsOf}
                        />
                      ) : (
                        <Typography variant="caption" sx={{ color: nexusColors.text.tertiary }}>
                          —
                        </Typography>
                      )}
                    </TableCell>

                    {/* Capabilities */}
                    <TableCell sx={cellSx} onClick={(e) => e.stopPropagation()}>
                      <CapabilityIndicator
                        capabilities={account.capabilities}
                        variant="icons"
                        size="small"
                      />
                    </TableCell>

                    {/* Actions */}
                    <TableCell sx={cellSx} align="center" onClick={(e) => e.stopPropagation()}>
                      <IconButton
                        size="small"
                        onClick={() => onEditAccount?.(account.id)}
                        sx={{ color: nexusColors.text.tertiary }}
                      >
                        <Edit sx={{ fontSize: 16 }} />
                      </IconButton>
                    </TableCell>
                  </TableRow>

                  {/* Expansion panel row */}
                  <TableRow>
                    <TableCell
                      sx={{
                        p: 0,
                        borderBottom: isExpanded ? 1 : 0,
                        borderColor: nexusColors.border.subtle,
                      }}
                      colSpan={10}
                    >
                      <Collapse in={isExpanded} timeout="auto" unmountOnExit>
                        <AccountExpansionPanel
                          account={account}
                          exposure={getExposure(account.id)}
                          strategyGroups={getStrategyGroups(account.id)}
                          ungroupedPositions={getUngroupedPositions(account.id)}
                        />
                      </Collapse>
                    </TableCell>
                  </TableRow>
                </Fragment>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Footer */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          p: 1.5,
          borderTop: 1,
          borderColor: nexusColors.border.subtle,
        }}
      >
        <Typography variant="caption" color="text.secondary">
          Total Rows: {accounts.length}
        </Typography>
      </Box>
    </Box>
  );
}

export default AccountsDataGrid;
