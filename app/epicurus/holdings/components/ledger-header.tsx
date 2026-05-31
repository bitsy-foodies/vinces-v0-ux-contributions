"use client";

/**
 * LedgerHeader - Page header with title, description, and refresh controls
 */

import { Box, Typography, Button, Chip, alpha } from "@mui/material";
import { Add } from "@mui/icons-material";
import { RefreshControls } from "@/components/nexus-mui/data-display";
import { nexusColors } from "@/theme/nexus-theme";

interface LedgerHeaderProps {
  accountCount: number;
  onRefresh: () => void;
  isRefreshing: boolean;
  autoRefreshEnabled: boolean;
  onAutoRefreshChange: (enabled: boolean) => void;
  autoRefreshInterval: number;
  onIntervalChange: (seconds: number) => void;
  lastRefreshTime?: Date;
  onAddAccount?: () => void;
}

export function LedgerHeader({
  accountCount,
  onRefresh,
  isRefreshing,
  autoRefreshEnabled,
  onAutoRefreshChange,
  autoRefreshInterval,
  onIntervalChange,
  lastRefreshTime,
  onAddAccount,
}: LedgerHeaderProps) {
  return (
    <Box sx={{ mb: 3 }}>
      {/* Breadcrumb */}
      <Typography
        variant="overline"
        sx={{
          color: nexusColors.text.tertiary,
          fontSize: "0.625rem",
          letterSpacing: "0.08em",
          mb: 0.5,
          display: "block",
        }}
      >
        EPICURUS / HOLDINGS
      </Typography>

      {/* Title row */}
      <Box
        sx={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          mb: 1,
        }}
      >
        <Box>
          <Typography
            variant="h4"
            component="h1"
            sx={{
              fontWeight: 600,
              color: nexusColors.text.primary,
              mb: 0.5,
            }}
          >
            Holdings
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: nexusColors.text.secondary,
              maxWidth: 600,
            }}
          >
            Account basics separate ownership, purpose, custodian, tax treatment,
            margin mechanics, capabilities, and latest observed values.
          </Typography>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <RefreshControls
            onRefresh={onRefresh}
            isRefreshing={isRefreshing}
            autoRefreshEnabled={autoRefreshEnabled}
            onAutoRefreshChange={onAutoRefreshChange}
            autoRefreshInterval={autoRefreshInterval}
            onIntervalChange={onIntervalChange}
            lastRefreshTime={lastRefreshTime}
            intervalOptions={[5, 10, 30, 60]}
          />
        </Box>
      </Box>

      {/* Subheader row */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mt: 2,
        }}
      >
        <Typography
          variant="body2"
          sx={{ color: nexusColors.text.secondary }}
        >
          {accountCount} accounts in holdings
        </Typography>

        {onAddAccount && (
          <Button
            variant="contained"
            size="small"
            startIcon={<Add />}
            onClick={onAddAccount}
            sx={{ textTransform: "none" }}
          >
            Add Account
          </Button>
        )}
      </Box>
    </Box>
  );
}

export default LedgerHeader;
