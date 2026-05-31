/**
 * Ledger Page Types
 *
 * Type definitions for the Epicurus Ledger page data structures.
 */

/**
 * Account-level data from the ledger
 */
export interface LedgerAccount {
  id: string;
  /** Human-readable account name */
  name: string;
  /** Owner of the account */
  owner: string;
  /** Custodian (e.g., Schwab, Fidelity) */
  custodian: string;
  /** Account number (masked) */
  accountNumber: string;
  /** Account type (e.g., Individual, Traditional IRA, Roth IRA) */
  accountType: string;
  /** Tax treatment */
  taxTreatment: "taxable" | "tax-deferred" | "tax-free" | "unknown";
  /** Margin type */
  marginType: "cash" | "reg-t" | "portfolio-margin" | "unknown";
  /** Net liquidation value */
  netLiq: number;
  /** Cash balance */
  cash: number;
  /** Buying power */
  buyingPower: number;
  /** Snapshot observed timestamp */
  snapshotObservedAt: Date;
  /** Source updated timestamp (for tooltip) */
  sourceUpdatedAt?: Date;
  /** Market as-of timestamp (for tooltip) */
  marketAsOf?: Date;
  /** Account capabilities */
  capabilities: AccountCapabilities;
  /** Portfolio assignment (optional) */
  portfolio?: string;
}

/**
 * Account trading capabilities and flags
 */
export interface AccountCapabilities {
  /** Equity trading enabled */
  equity: boolean;
  /** Margin trading enabled */
  margin: boolean;
  /** Options trading level (0 = disabled, 1-4 = levels) */
  optionsLevel: number;
  /** Short selling enabled */
  shortSelling: boolean;
  /** Manual approval required for trades */
  manualApproval: boolean;
  /** Included in deployable capital calculations */
  deployableCapital: boolean;
}

/**
 * Account exposure summary (shown in expansion panel)
 */
export interface AccountExposure {
  accountId: string;
  /** Total position market value */
  positionMarketValue: number;
  /** Cash balance */
  cash: number;
  /** Computed net liquidation */
  computedNetLiq: number;
  /** Ledger net liquidation (from custodian) */
  ledgerNetLiq: number;
  /** Variance between computed and ledger */
  variance: number;
}

/**
 * Strategy group (option structures)
 */
export interface StrategyGroup {
  id: string;
  accountId: string;
  /** Group name (e.g., "RCAT Long Call") */
  name: string;
  /** Underlying symbol */
  underlying: string;
  /** Strategy type (e.g., "Long Call", "Long LEAP Call") */
  strategyType: string;
  /** Number of legs */
  legs: number;
  /** Number of positions in the group */
  positionCount: number;
  /** Total quantity */
  quantity: number;
  /** Current market value */
  marketValue: number;
  /** Unrealized P/L */
  unrealizedPL: number;
  /** Max profit (null if unlimited) */
  maxProfit: number | null;
  /** Max loss (null if unlimited) */
  maxLoss: number | null;
  /** Breakeven price */
  breakeven: number;
  /** Days to expiration */
  dte: number;
  /** Quote freshness age in minutes */
  quoteFreshnessMinutes: number;
  /** Match status */
  status: "matched" | "unmatched" | "partial";
}

/**
 * Ungrouped position (standalone holdings)
 */
export interface UngroupedPosition {
  id: string;
  accountId: string;
  /** Instrument identifier */
  instrument: string;
  /** Position type */
  type: "equity" | "fixed-income" | "option" | "etf" | "mutual-fund" | "other";
  /** Number of units */
  units: number;
  /** Face value (for fixed income) */
  faceValue?: number;
  /** Average cost basis */
  avgCost: number;
  /** Current mark price */
  mark: number;
  /** Current market value */
  marketValue: number;
  /** Unrealized P/L */
  unrealizedPL: number;
  /** Quote freshness age in minutes */
  quoteFreshnessMinutes: number;
  /** Snapshot freshness age in minutes */
  snapshotFreshnessMinutes: number;
  /** Additional tags (e.g., maturity date) */
  tags?: PositionTag[];
}

/**
 * Position metadata tags
 */
export interface PositionTag {
  label: string;
  value: string;
}

/**
 * Ledger view tab
 */
export type LedgerTab = "ledger" | "positions";

/**
 * Ledger page state
 */
export interface LedgerPageState {
  /** Active tab */
  activeTab: LedgerTab;
  /** Expanded account IDs */
  expandedAccounts: Set<string>;
  /** Auto-refresh enabled */
  autoRefreshEnabled: boolean;
  /** Auto-refresh interval (seconds) */
  autoRefreshInterval: number;
  /** Loading state */
  isLoading: boolean;
  /** Last refresh timestamp */
  lastRefreshTime?: Date;
}

/**
 * Column visibility preferences
 */
export interface LedgerColumnVisibility {
  owner: boolean;
  portfolio: boolean;
  custodian: boolean;
  accountType: boolean;
  taxTreatment: boolean;
  marginType: boolean;
}
