"use client";

/**
 * LedgerTabs - Tab navigation between Ledger and Positions views
 */

import { Box, Tab, Tabs, alpha } from "@mui/material";
import { nexusColors } from "@/theme/nexus-theme";
import type { LedgerTab } from "../types";

interface LedgerTabsProps {
  activeTab: LedgerTab;
  onChange: (tab: LedgerTab) => void;
}

export function LedgerTabs({ activeTab, onChange }: LedgerTabsProps) {
  return (
    <Box
      sx={{
        borderBottom: 1,
        borderColor: "divider",
        mb: 2,
      }}
    >
      <Tabs
        value={activeTab}
        onChange={(_, value) => onChange(value)}
        sx={{
          minHeight: 40,
          "& .MuiTab-root": {
            minHeight: 40,
            textTransform: "none",
            fontWeight: 500,
            fontSize: "0.875rem",
            px: 3,
          },
          "& .Mui-selected": {
            color: nexusColors.text.primary,
          },
          "& .MuiTabs-indicator": {
            bgcolor: nexusColors.primary.main,
          },
        }}
      >
        <Tab label="Ledger" value="ledger" />
        <Tab label="Positions" value="positions" />
      </Tabs>
    </Box>
  );
}

export default LedgerTabs;
