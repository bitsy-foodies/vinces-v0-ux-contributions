"use client";

/**
 * Epicurus Ledger Page
 *
 * Account management view showing brokerage accounts with expandable
 * detail panels for positions, strategy groups, and exposure summaries.
 */

import { Box } from "@mui/material";
import { NexusShell } from "@/components/nexus-mui/nexus-shell";
import { useLedgerData } from "./hooks";
import {
  LedgerHeader,
  LedgerTabs,
  AccountsDataGrid,
} from "./components";

export default function LedgerPage() {
  const {
    accounts,
    state,
    refresh,
    toggleExpanded,
    setAutoRefresh,
    setRefreshInterval,
    setActiveTab,
    getExposure,
    getStrategyGroups,
    getUngroupedPositions,
  } = useLedgerData();

  return (
    <NexusShell initialPlatform="epicurus">
      <Box sx={{ p: 3 }}>
        <LedgerHeader
          accountCount={accounts.length}
          onRefresh={refresh}
          isRefreshing={state.isLoading}
          autoRefreshEnabled={state.autoRefreshEnabled}
          onAutoRefreshChange={setAutoRefresh}
          autoRefreshInterval={state.autoRefreshInterval}
          onIntervalChange={setRefreshInterval}
          lastRefreshTime={state.lastRefreshTime}
          onAddAccount={() => {
            // TODO: Open add account dialog
            console.log("[v0] Add account clicked");
          }}
        />

        <LedgerTabs activeTab={state.activeTab} onChange={setActiveTab} />

        {state.activeTab === "ledger" && (
          <AccountsDataGrid
            accounts={accounts}
            expandedAccounts={state.expandedAccounts}
            onToggleExpanded={toggleExpanded}
            getExposure={getExposure}
            getStrategyGroups={getStrategyGroups}
            getUngroupedPositions={getUngroupedPositions}
            onEditAccount={(id) => {
              console.log("[v0] Edit account:", id);
            }}
          />
        )}

        {state.activeTab === "positions" && (
          <Box
            sx={{
              py: 8,
              textAlign: "center",
              color: "text.secondary",
            }}
          >
            Positions view coming soon - will show all positions across accounts
            in a flat list.
          </Box>
        )}
      </Box>
    </NexusShell>
  );
}
