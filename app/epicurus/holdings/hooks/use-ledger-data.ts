"use client";

/**
 * useLedgerData - Hook for managing Ledger data and state
 *
 * This is a placeholder hook that will be replaced with actual
 * data fetching logic by Clio. Currently uses mock data for
 * UI development and testing.
 */

import { useState, useCallback, useEffect } from "react";
import type {
  LedgerAccount,
  AccountExposure,
  StrategyGroup,
  UngroupedPosition,
  LedgerPageState,
} from "../types";

// Mock data generator
const generateMockAccounts = (): LedgerAccount[] => {
  const now = new Date();
  const minutesAgo = (m: number) => new Date(now.getTime() - m * 60 * 1000);

  return [
    {
      id: "acc-1",
      name: "Demo Active Trading",
      owner: "FV",
      custodian: "FV",
      accountNumber: "****0001",
      accountType: "Business Taxable",
      taxTreatment: "taxable",
      marginType: "reg-t",
      netLiq: 70225.0,
      cash: 25000.0,
      buyingPower: 90000.0,
      snapshotObservedAt: minutesAgo(29),
      capabilities: {
        equity: true,
        margin: true,
        optionsLevel: 3,
        shortSelling: true,
        manualApproval: true,
        deployableCapital: true,
      },
    },
    {
      id: "acc-2",
      name: "Schwab Taxable",
      owner: "FV",
      custodian: "Schwab",
      accountNumber: "****0002",
      accountType: "Taxable",
      taxTreatment: "taxable",
      marginType: "cash",
      netLiq: 0,
      cash: 0,
      buyingPower: 0,
      snapshotObservedAt: minutesAgo(0), // No data
      capabilities: {
        equity: true,
        margin: false,
        optionsLevel: 2,
        shortSelling: false,
        manualApproval: true,
        deployableCapital: true,
      },
    },
    {
      id: "acc-3",
      name: "Connor ESA",
      owner: "Connor",
      custodian: "Schwab",
      accountNumber: "****2187",
      accountType: "ESA",
      taxTreatment: "tax-free",
      marginType: "cash",
      netLiq: 25260.13,
      cash: 15361.13,
      buyingPower: 0,
      snapshotObservedAt: minutesAgo(27),
      capabilities: {
        equity: true,
        margin: false,
        optionsLevel: 0,
        shortSelling: false,
        manualApproval: true,
        deployableCapital: true,
      },
    },
    {
      id: "acc-4",
      name: "Dave HSBA",
      owner: "Dave",
      custodian: "Schwab",
      accountNumber: "****7013",
      accountType: "HSA",
      taxTreatment: "tax-free",
      marginType: "cash",
      netLiq: 15331.6,
      cash: 5432.6,
      buyingPower: 0,
      snapshotObservedAt: minutesAgo(58),
      capabilities: {
        equity: true,
        margin: false,
        optionsLevel: 0,
        shortSelling: false,
        manualApproval: true,
        deployableCapital: true,
      },
    },
    {
      id: "acc-5",
      name: "Dave Invest 1",
      owner: "Dave",
      custodian: "Schwab",
      accountNumber: "****6512",
      accountType: "Individual",
      taxTreatment: "taxable",
      marginType: "reg-t",
      netLiq: 5674.95,
      cash: 5674.95,
      buyingPower: 11352.0,
      snapshotObservedAt: minutesAgo(1196),
      capabilities: {
        equity: true,
        margin: true,
        optionsLevel: 0,
        shortSelling: false,
        manualApproval: true,
        deployableCapital: true,
      },
    },
    {
      id: "acc-6",
      name: "Dave Invest 2",
      owner: "Dave",
      custodian: "Schwab",
      accountNumber: "****4248",
      accountType: "Individual",
      taxTreatment: "taxable",
      marginType: "cash",
      netLiq: 1657.4,
      cash: 35.26,
      buyingPower: 35.26,
      snapshotObservedAt: minutesAgo(56),
      capabilities: {
        equity: true,
        margin: false,
        optionsLevel: 0,
        shortSelling: false,
        manualApproval: true,
        deployableCapital: true,
      },
    },
    {
      id: "acc-7",
      name: "Dave IRA Roth",
      owner: "Dave",
      custodian: "Schwab",
      accountNumber: "****2300",
      accountType: "Roth IRA",
      taxTreatment: "tax-free",
      marginType: "cash",
      netLiq: 71060.49,
      cash: 71060.49,
      buyingPower: 71060.49,
      snapshotObservedAt: minutesAgo(29),
      capabilities: {
        equity: true,
        margin: false,
        optionsLevel: 0,
        shortSelling: false,
        manualApproval: true,
        deployableCapital: true,
      },
    },
    {
      id: "acc-8",
      name: "Dave IRA Trad",
      owner: "Dave",
      custodian: "Schwab",
      accountNumber: "****3137",
      accountType: "Traditional IRA",
      taxTreatment: "tax-deferred",
      marginType: "cash",
      netLiq: 322227.89,
      cash: 22833.64,
      buyingPower: 22833.64,
      snapshotObservedAt: minutesAgo(52),
      capabilities: {
        equity: true,
        margin: false,
        optionsLevel: 0,
        shortSelling: false,
        manualApproval: true,
        deployableCapital: true,
      },
    },
  ];
};

const generateMockExposure = (accountId: string): AccountExposure => {
  // Generate reasonable mock exposure data
  const base = {
    "acc-8": {
      positionMarketValue: 299394.25,
      cash: 22833.64,
      computedNetLiq: 322227.89,
      ledgerNetLiq: 322227.89,
      variance: 0,
    },
  };

  return (
    base[accountId as keyof typeof base] || {
      positionMarketValue: 0,
      cash: 0,
      computedNetLiq: 0,
      ledgerNetLiq: 0,
      variance: 0,
    }
  );
};

const generateMockStrategyGroups = (accountId: string): StrategyGroup[] => {
  if (accountId !== "acc-8") return [];

  return [
    {
      id: "sg-1",
      accountId,
      name: "RCAT Long Call",
      underlying: "RCAT",
      strategyType: "Long Call",
      legs: 1,
      positionCount: 1,
      quantity: 1,
      marketValue: 942.5,
      unrealizedPL: 74.84,
      maxProfit: null,
      maxLoss: 867.66,
      breakeven: 14.68,
      dte: 229,
      quoteFreshnessMinutes: 0,
      status: "matched",
    },
    {
      id: "sg-2",
      accountId,
      name: "NKE Long LEAP Call",
      underlying: "NKE",
      strategyType: "Long LEAP Call",
      legs: 1,
      positionCount: 1,
      quantity: 2,
      marketValue: 810.0,
      unrealizedPL: -1561.32,
      maxProfit: null,
      maxLoss: 2371.32,
      breakeven: 81.86,
      dte: 565,
      quoteFreshnessMinutes: 0,
      status: "matched",
    },
    {
      id: "sg-3",
      accountId,
      name: "DRTS Long Call",
      underlying: "DRTS",
      strategyType: "Long Call",
      legs: 1,
      positionCount: 1,
      quantity: 1,
      marketValue: 450.0,
      unrealizedPL: 33.34,
      maxProfit: null,
      maxLoss: 416.66,
      breakeven: 11.67,
      dte: 229,
      quoteFreshnessMinutes: 0,
      status: "matched",
    },
  ];
};

const generateMockUngroupedPositions = (
  accountId: string
): UngroupedPosition[] => {
  if (accountId !== "acc-8") return [];

  return [
    {
      id: "up-1",
      accountId,
      instrument: "912797RS8",
      type: "fixed-income",
      units: 300,
      faceValue: 0,
      avgCost: 99.029,
      mark: 99.064,
      marketValue: 297191.75,
      unrealizedPL: 104.75,
      quoteFreshnessMinutes: 18,
      snapshotFreshnessMinutes: 18,
      tags: [
        { label: "Fixed Income", value: "" },
        { label: "Maturity 9/3/2026", value: "" },
        { label: "95 Days To Maturity", value: "" },
      ],
    },
  ];
};

export function useLedgerData() {
  const [state, setState] = useState<LedgerPageState>({
    activeTab: "ledger",
    expandedAccounts: new Set(),
    autoRefreshEnabled: false,
    autoRefreshInterval: 5,
    isLoading: false,
    lastRefreshTime: new Date(),
  });

  const [accounts, setAccounts] = useState<LedgerAccount[]>([]);

  // Initial load
  useEffect(() => {
    setAccounts(generateMockAccounts());
  }, []);

  // Refresh data
  const refresh = useCallback(async () => {
    setState((s) => ({ ...s, isLoading: true }));

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500));

    setAccounts(generateMockAccounts());
    setState((s) => ({
      ...s,
      isLoading: false,
      lastRefreshTime: new Date(),
    }));
  }, []);

  // Toggle account expansion
  const toggleExpanded = useCallback((accountId: string) => {
    setState((s) => {
      const expanded = new Set(s.expandedAccounts);
      if (expanded.has(accountId)) {
        expanded.delete(accountId);
      } else {
        expanded.add(accountId);
      }
      return { ...s, expandedAccounts: expanded };
    });
  }, []);

  // Get exposure for account
  const getExposure = useCallback(
    (accountId: string) => generateMockExposure(accountId),
    []
  );

  // Get strategy groups for account
  const getStrategyGroups = useCallback(
    (accountId: string) => generateMockStrategyGroups(accountId),
    []
  );

  // Get ungrouped positions for account
  const getUngroupedPositions = useCallback(
    (accountId: string) => generateMockUngroupedPositions(accountId),
    []
  );

  // Set auto-refresh
  const setAutoRefresh = useCallback((enabled: boolean) => {
    setState((s) => ({ ...s, autoRefreshEnabled: enabled }));
  }, []);

  // Set refresh interval
  const setRefreshInterval = useCallback((seconds: number) => {
    setState((s) => ({ ...s, autoRefreshInterval: seconds }));
  }, []);

  // Set active tab
  const setActiveTab = useCallback((tab: "ledger" | "positions") => {
    setState((s) => ({ ...s, activeTab: tab }));
  }, []);

  return {
    // State
    accounts,
    state,

    // Actions
    refresh,
    toggleExpanded,
    setAutoRefresh,
    setRefreshInterval,
    setActiveTab,

    // Data getters
    getExposure,
    getStrategyGroups,
    getUngroupedPositions,
  };
}
