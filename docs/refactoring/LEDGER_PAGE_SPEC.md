# Ledger Page Refactoring Specification

## Overview

This document specifies how to refactor the existing Epicurus Ledger page using the Nexus Semantic Design System. The Ledger is a core operational view displaying brokerage accounts, their positions, strategy structures, and real-time financial state.

---

## Current Page Analysis

### Page Structure
```
┌─────────────────────────────────────────────────────────────────────┐
│ EPICURUS / LEDGER (breadcrumb)          [Refresh] [5▼] □Auto [time]│
├─────────────────────────────────────────────────────────────────────┤
│ Ledger (h1)                                                         │
│ Account basics separate ownership, purpose...                       │
├─────────────────────────────────────────────────────────────────────┤
│         [====== Ledger ======]  [     Positions     ]              │
├─────────────────────────────────────────────────────────────────────┤
│ 18 accounts in the ledger                          [+ Add Account] │
├─────────────────────────────────────────────────────────────────────┤
│ + │ Account        │Tax│Margin│NetLiq│Cash│BP│Fresh│Caps│Actions  │
│───┼────────────────┼───┼──────┼──────┼────┼──┼─────┼────┼─────────│
│ + │ FV Demo Active │Bus│Reg T │$70k  │$25k│$90k│●29m│chips│ ✎     │
│ − │ Schwab IRA ... │Unk│Unkn  │$322k │$22k│$22k│●53m│chips│ ✎     │
│   ├───────────────────────────────────────────────────────────────┤
│   │ Account-Scoped Exposure                    [Ledger cash $22k] │
│   │ ┌──────────┬──────────┬──────────┬──────────┬──────────┐      │
│   │ │Pos MktVal│  Cash    │Comp NetLq│Ldgr NetLq│ Variance │      │
│   │ │$299,394  │$22,833   │$322,227  │$322,227  │  $0.00   │      │
│   │ └──────────┴──────────┴──────────┴──────────┴──────────┘      │
│   │ [=== Grouped View ===] [    Flat View    ]                    │
│   │ ┌─────────────────────────────────────────────────────────┐   │
│   │ │ Strategy Groups                                          │   │
│   │ │ GroupName│Underlying│Type│Qty│MktVal│P/L│MaxProf│DTE│St │   │
│   │ │ RCAT Call│   RCAT   │Long│ 1 │ $942 │+$74│ $867 │229│✓  │   │
│   │ └─────────────────────────────────────────────────────────┘   │
│   │ ┌─────────────────────────────────────────────────────────┐   │
│   │ │ Ungrouped Positions                                      │   │
│   │ │ Instrument│Type│Units│FaceVal│Cost│Mark│MktVal│P/L│Fresh│   │
│   │ │ 912797RS8 │FI  │ 300 │ $0    │99  │99  │$297k │+$104│●18m│   │
│   │ └─────────────────────────────────────────────────────────┘   │
│ + │ Schwab Trade 1...                                             │
└─────────────────────────────────────────────────────────────────────┘
```

### Identified UI Patterns

| Current Pattern | Semantic Token Domain | Recommended Component |
|-----------------|----------------------|----------------------|
| Freshness dots (●29m, ●1196m) | `operational.dataFreshness` | `<FreshnessIndicator />` |
| P/L coloring (green/red) | `financial.direction` | `<FinancialValue />` |
| Capability chips (EQ, MRG, OPT3) | `operational.capability` | `<CapabilityChip />` |
| Status badges (Matched) | `workflow.status` | `<StatusChip />` |
| Summary stat cards | `layout.statCard` | `<StatCard />` |
| Expandable rows | `layout.expandableRow` | `<CollapsibleTableRow />` |
| Tab navigation | MUI Tabs | `<Tabs />` |
| Refresh controls | `operational.refresh` | `<RefreshControls />` |

---

## Semantic Token Mapping

### 1. Data Freshness (Critical for Trading)

```typescript
// Current: Colored dots with "29m", "1196m" etc.
// New: Use operational.dataFreshness tokens

import { operationalTokens } from '@/theme/tokens';

const getFreshnessState = (ageMinutes: number): DataFreshnessState => {
  if (ageMinutes <= 1) return 'realtime';      // < 1 min
  if (ageMinutes <= 5) return 'fresh';         // 1-5 min  
  if (ageMinutes <= 15) return 'recent';       // 5-15 min
  if (ageMinutes <= 60) return 'stale';        // 15-60 min
  if (ageMinutes <= 1440) return 'aged';       // 1-24 hours
  return 'expired';                             // > 24 hours
};

// Visual mapping:
// realtime: pulsing teal dot (streaming)
// fresh: solid green dot
// recent: solid amber dot  
// stale: solid orange dot with warning
// aged: red dot with alert
// expired: grey dot with error state
```

### 2. Financial Values (P/L, Market Values)

```typescript
// Current: Simple green/red text
// New: Use riskTokens.financialDirection

import { getFinancialColor } from '@/theme';

// Positive P/L: success.main (#22C55E)
// Negative P/L: error.main (#EF4444)
// Zero/Neutral: text.secondary

// Enhanced: Add magnitude indicators
const getPLSeverity = (pnl: number, notional: number): Severity => {
  const pctChange = Math.abs(pnl / notional);
  if (pctChange > 0.10) return 'high';    // >10% move
  if (pctChange > 0.05) return 'medium';  // 5-10% move
  return 'low';                            // <5% move
};
```

### 3. Capability Chips

```typescript
// Current: Small grey chips (EQ, MRG, OPT3, SS, MAN, DEP)
// New: Categorized by capability type with semantic colors

const capabilityCategories = {
  assetClass: ['EQ', 'OPT', 'OPT2', 'OPT3', 'FI', 'FX'],  // primary.light bg
  margin: ['MRG', 'CASH', 'IRA'],                          // info.light bg
  features: ['SS', 'MAN', 'DEP'],                          // neutral bg
};

// Tooltip on hover explains each:
// EQ = Equities, MRG = Margin, OPT3 = Level 3 Options, etc.
```

### 4. Strategy Status

```typescript
// Current: Green "Matched" chip
// New: Use workflow.status tokens

type StrategyStatus = 
  | 'matched'      // All positions reconciled - success
  | 'partial'      // Some positions unmatched - warning
  | 'unmatched'    // Structure broken - error
  | 'pending'      // Awaiting confirmation - info
  | 'expired'      // Past expiration - muted
  | 'assigned'     // Option assigned - alert
  ;
```

---

## Component Architecture

### Page Component Hierarchy

```
<EpicurusLedgerPage>
  ├── <PageHeader>
  │   ├── <Breadcrumb path={['Epicurus', 'Ledger']} />
  │   ├── <PageTitle title="Ledger" description="..." />
  │   └── <RefreshControls interval={5} autoRefresh={false} lastUpdate={...} />
  │
  ├── <Tabs value="ledger">
  │   ├── <Tab label="Ledger" value="ledger" />
  │   └── <Tab label="Positions" value="positions" />
  │
  ├── <SectionHeader>
  │   ├── <Typography>18 accounts in the ledger</Typography>
  │   └── <Button startIcon={<Add />}>Add Account</Button>
  │
  └── <AccountsTable>
      ├── <AccountsTableHead />
      └── <AccountsTableBody>
          ├── <AccountRow account={...} expanded={false} />
          ├── <AccountRow account={...} expanded={true}>
          │   └── <AccountExpansionPanel>
          │       ├── <ExposureSummary>
          │       │   ├── <StatCard label="Position Market Value" ... />
          │       │   ├── <StatCard label="Cash" ... />
          │       │   ├── <StatCard label="Computed Net Liq" ... />
          │       │   ├── <StatCard label="Ledger Net Liq" ... />
          │       │   └── <StatCard label="Variance" ... />
          │       │
          │       ├── <ViewToggle value="grouped" />
          │       │
          │       ├── <StrategyGroupsTable>
          │       │   └── <StrategyGroupRow ... />
          │       │
          │       └── <UngroupedPositionsTable>
          │           └── <PositionRow ... />
          │
          └── <AccountRow account={...} expanded={false} />
```

### New Shared Components to Create

```typescript
// 1. FreshnessIndicator - Replaces colored dots
interface FreshnessIndicatorProps {
  ageMinutes: number;
  showLabel?: boolean;
  size?: 'sm' | 'md';
  streaming?: boolean;
}

// 2. FinancialValue - Replaces manual color logic
interface FinancialValueProps {
  value: number;
  format?: 'currency' | 'percent' | 'number';
  showSign?: boolean;
  colorize?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

// 3. CapabilityChips - Replaces ad-hoc chips
interface CapabilityChipsProps {
  capabilities: string[];
  maxVisible?: number;
  size?: 'sm' | 'md';
}

// 4. RefreshControls - Standardized refresh UI
interface RefreshControlsProps {
  onRefresh: () => void;
  intervals: number[];
  selectedInterval: number;
  onIntervalChange: (interval: number) => void;
  autoRefresh: boolean;
  onAutoRefreshChange: (enabled: boolean) => void;
  lastUpdate: Date;
  loading?: boolean;
}

// 5. VarianceIndicator - Shows computed vs expected
interface VarianceIndicatorProps {
  computed: number;
  expected: number;
  tolerance?: number;
  format?: 'currency' | 'percent';
}
```

---

## MUI DataGrid Premium Integration

The accounts table is a perfect candidate for MUI DataGrid Premium:

```typescript
const accountColumns: GridColDef[] = [
  {
    field: 'expand',
    headerName: '',
    width: 40,
    renderCell: (params) => <ExpandButton row={params.row} />,
  },
  {
    field: 'account',
    headerName: 'Account',
    flex: 1,
    minWidth: 200,
    renderCell: (params) => <AccountCell account={params.row} />,
  },
  {
    field: 'tax',
    headerName: 'Tax',
    width: 100,
  },
  {
    field: 'margin',
    headerName: 'Margin',
    width: 100,
  },
  {
    field: 'netLiq',
    headerName: 'Net Liq',
    width: 120,
    type: 'number',
    renderCell: (params) => <FinancialValue value={params.value} format="currency" />,
  },
  {
    field: 'cash',
    headerName: 'Cash',
    width: 120,
    type: 'number',
    renderCell: (params) => <FinancialValue value={params.value} format="currency" />,
  },
  {
    field: 'buyingPower',
    headerName: 'Buying Power',
    width: 120,
    type: 'number',
    renderCell: (params) => <FinancialValue value={params.value} format="currency" />,
  },
  {
    field: 'freshness',
    headerName: 'Freshness',
    width: 80,
    renderCell: (params) => <FreshnessIndicator ageMinutes={params.value} />,
  },
  {
    field: 'capabilities',
    headerName: 'Capabilities',
    width: 180,
    renderCell: (params) => <CapabilityChips capabilities={params.value} />,
  },
  {
    field: 'actions',
    headerName: 'Actions',
    width: 80,
    renderCell: (params) => <AccountActions account={params.row} />,
  },
];

// Use detail panel for expansion
const getDetailPanelContent = useCallback(
  ({ row }: GridRowParams) => <AccountExpansionPanel account={row} />,
  []
);
```

---

## Styling Patterns

### Surface Hierarchy

```typescript
// Page background: nexusColors.background.default (#0A0A0C)
// Section cards: nexusColors.background.paper (#111114)
// Nested panels: nexusColors.background.elevated (#18181B)
// Hover states: nexusColors.background.hover (#1F1F23)

// Borders
// Table borders: nexusColors.border.subtle (12% white)
// Card borders: nexusColors.border.default (15% white)
// Active/focus: nexusColors.border.interactive (primary color)
```

### Typography for Financial Data

```typescript
// Account names: body1, fontWeight 500
// Financial values: body2, fontFamily 'mono', tabular-nums
// Column headers: caption, uppercase, letterSpacing 0.05em
// Status text: caption, fontWeight 500
// Descriptions: body2, color text.secondary
```

### Spacing

```typescript
// Page padding: 24px (spacing(3))
// Section gap: 24px
// Card padding: 16px
// Table cell padding: 8px 12px
// Stat card internal: 12px
// Chip gap: 4px
```

---

## Interaction Patterns

### Row Expansion

```typescript
// Click expand icon → smooth height animation (200ms ease-out)
// Expanded panel slides in from collapsed state
// Other rows remain visible (no accordion collapse)
// Scroll position maintained

// Keyboard: Enter/Space to toggle
// Focus trap within expanded panel
```

### Refresh Behavior

```typescript
// Manual refresh: Button click with loading spinner
// Auto-refresh: Checkbox toggle with interval dropdown
// Visual feedback: Subtle pulse on updated rows
// Stale data: Progressive visual degradation via freshness tokens

// During refresh:
// - Disable refresh button
// - Show loading indicator
// - Maintain current data visible
// - On complete: animate changes
```

### Hover States

```typescript
// Row hover: background.hover (#1F1F23)
// Cell hover (interactive): border highlight
// Action icon hover: opacity 1, scale 1.05
// Chip hover: show tooltip with full description
```

---

## Accessibility Requirements

1. **Keyboard Navigation**
   - Tab through interactive elements
   - Arrow keys for table navigation
   - Enter/Space to expand rows
   - Escape to collapse

2. **Screen Reader**
   - Announce row expansion state
   - Read financial values with currency
   - Announce freshness state ("Data updated 29 minutes ago")
   - Status badges have aria-label

3. **Color Independence**
   - P/L uses icons in addition to color (↑/↓)
   - Freshness has text label, not just dot
   - Status has text, not just color

4. **Focus Indicators**
   - 2px outline on focus
   - High contrast mode support

---

## Migration Checklist

### Phase 1: Core Components
- [ ] Create `<FreshnessIndicator />` component
- [ ] Create `<FinancialValue />` component  
- [ ] Create `<CapabilityChips />` component
- [ ] Create `<RefreshControls />` component
- [ ] Create `<VarianceIndicator />` component

### Phase 2: Page Structure
- [ ] Create `<EpicurusLedgerPage />` container
- [ ] Implement `<PageHeader />` with refresh controls
- [ ] Implement `<AccountsTable />` with DataGrid Premium
- [ ] Implement expansion panel architecture

### Phase 3: Detail Panels
- [ ] Create `<AccountExpansionPanel />`
- [ ] Create `<ExposureSummary />` stat cards
- [ ] Create `<StrategyGroupsTable />`
- [ ] Create `<UngroupedPositionsTable />`

### Phase 4: Polish
- [ ] Apply semantic tokens throughout
- [ ] Implement animations/transitions
- [ ] Add keyboard navigation
- [ ] Test accessibility
- [ ] Responsive breakpoints (if applicable)

---

## File Structure

```
app/
  epicurus/
    ledger/
      page.tsx                    # Main page component
      components/
        accounts-table.tsx        # DataGrid with accounts
        account-row.tsx           # Row renderer
        account-expansion-panel.tsx
        exposure-summary.tsx
        strategy-groups-table.tsx
        ungrouped-positions-table.tsx
        refresh-controls.tsx      # Could be shared
      hooks/
        use-ledger-data.ts        # Data fetching/state
        use-account-expansion.ts  # Expansion state
      types/
        ledger.types.ts           # TypeScript interfaces

components/
  nexus-mui/
    data-display/
      freshness-indicator.tsx     # Shared component
      financial-value.tsx         # Shared component
      capability-chips.tsx        # Shared component
      variance-indicator.tsx      # Shared component
```

---

## Example: FreshnessIndicator Implementation

```tsx
'use client';

import { Box, Typography, Tooltip } from '@mui/material';
import { keyframes } from '@mui/system';
import { operationalTokens } from '@/theme/tokens';
import { nexusColors } from '@/theme';

const pulse = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
`;

interface FreshnessIndicatorProps {
  ageMinutes: number;
  showLabel?: boolean;
  size?: 'sm' | 'md';
  streaming?: boolean;
}

export function FreshnessIndicator({
  ageMinutes,
  showLabel = true,
  size = 'sm',
  streaming = false,
}: FreshnessIndicatorProps) {
  const state = getFreshnessState(ageMinutes);
  const config = operationalTokens.dataFreshness[state];
  
  const dotSize = size === 'sm' ? 6 : 8;
  
  const formatAge = (minutes: number): string => {
    if (minutes < 1) return '<1m';
    if (minutes < 60) return `${Math.round(minutes)}m`;
    if (minutes < 1440) return `${Math.round(minutes / 60)}h`;
    return `${Math.round(minutes / 1440)}d`;
  };

  const getTooltip = (): string => {
    const labels: Record<string, string> = {
      realtime: 'Real-time streaming data',
      fresh: 'Data updated within last 5 minutes',
      recent: 'Data updated within last 15 minutes',
      stale: 'Data may be outdated (15-60 min old)',
      aged: 'Data is significantly outdated (>1 hour)',
      expired: 'Data has expired (>24 hours)',
    };
    return labels[state];
  };

  return (
    <Tooltip title={getTooltip()} arrow>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
        <Box
          sx={{
            width: dotSize,
            height: dotSize,
            borderRadius: '50%',
            bgcolor: config.color,
            animation: streaming || state === 'realtime' 
              ? `${pulse} 2s ease-in-out infinite` 
              : 'none',
            boxShadow: state === 'realtime' 
              ? `0 0 8px ${config.color}` 
              : 'none',
          }}
        />
        {showLabel && (
          <Typography
            variant="caption"
            sx={{
              color: state === 'stale' || state === 'aged' || state === 'expired'
                ? config.color
                : nexusColors.text.secondary,
              fontFeatureSettings: '"tnum"',
              fontFamily: 'monospace',
              fontSize: size === 'sm' ? '0.7rem' : '0.75rem',
            }}
          >
            {formatAge(ageMinutes)}
          </Typography>
        )}
      </Box>
    </Tooltip>
  );
}

function getFreshnessState(ageMinutes: number) {
  if (ageMinutes <= 1) return 'realtime';
  if (ageMinutes <= 5) return 'fresh';
  if (ageMinutes <= 15) return 'recent';
  if (ageMinutes <= 60) return 'stale';
  if (ageMinutes <= 1440) return 'aged';
  return 'expired';
}
```

---

## Notes

1. **DataGrid Premium Master-Detail**: Use the built-in detail panel feature rather than custom expansion logic for better performance and accessibility.

2. **Virtualization**: With 18+ accounts potentially having many positions each, ensure virtualization is enabled for smooth scrolling.

3. **Real-time Updates**: Consider WebSocket integration for streaming freshness updates rather than polling.

4. **Error States**: Add empty states, loading skeletons, and error boundaries not shown in current screenshots.

5. **Responsive**: While this is desktop-first, consider how the expanded panels behave at narrower widths.
