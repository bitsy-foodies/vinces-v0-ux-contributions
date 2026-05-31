"use client";

/**
 * RefreshControls - Data refresh toolbar component
 *
 * Provides manual refresh, auto-refresh toggle, and timestamp display
 * for data-driven views like the Ledger.
 *
 * @see NEXUS_SEMANTIC_DESIGN_SYSTEM.md for design rationale
 */

import { useState, useEffect, useCallback } from "react";
import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  MenuItem,
  Select,
  Typography,
  CircularProgress,
  Tooltip,
  alpha,
} from "@mui/material";
import { Refresh } from "@mui/icons-material";
import { nexusColors } from "@/theme/nexus-theme";

/**
 * Format a date consistently to avoid hydration mismatches.
 * Uses UTC timezone and ISO-ish format for consistency.
 */
function formatTimestampSafe(date: Date): string {
  // Use toISOString() and format it for display - this is consistent server/client
  const iso = date.toISOString();
  // Format: "2026-05-31T22:10:09.000Z" -> "5/31/2026, 10:10:09 PM UTC"
  const d = new Date(iso);
  const month = d.getUTCMonth() + 1;
  const day = d.getUTCDate();
  const year = d.getUTCFullYear();
  const hours = d.getUTCHours();
  const minutes = d.getUTCMinutes().toString().padStart(2, "0");
  const seconds = d.getUTCSeconds().toString().padStart(2, "0");
  const ampm = hours >= 12 ? "PM" : "AM";
  const hour12 = hours % 12 || 12;
  return `${month}/${day}/${year}, ${hour12}:${minutes}:${seconds} ${ampm} UTC`;
}

interface RefreshControlsProps {
  /** Callback when refresh is requested */
  onRefresh: () => void | Promise<void>;
  /** Whether a refresh is currently in progress */
  isRefreshing?: boolean;
  /** Timestamp of the last successful refresh */
  lastRefreshTime?: Date;
  /** Auto-refresh enabled state */
  autoRefreshEnabled?: boolean;
  /** Callback when auto-refresh is toggled */
  onAutoRefreshChange?: (enabled: boolean) => void;
  /** Auto-refresh interval in seconds */
  autoRefreshInterval?: number;
  /** Callback when interval changes */
  onIntervalChange?: (seconds: number) => void;
  /** Available interval options */
  intervalOptions?: number[];
  /** Size variant */
  size?: "small" | "medium";
  /** Show the interval selector */
  showIntervalSelector?: boolean;
}

export function RefreshControls({
  onRefresh,
  isRefreshing = false,
  lastRefreshTime,
  autoRefreshEnabled = false,
  onAutoRefreshChange,
  autoRefreshInterval = 5,
  onIntervalChange,
  intervalOptions = [5, 10, 30, 60],
  size = "small",
  showIntervalSelector = true,
}: RefreshControlsProps) {
  const [countdown, setCountdown] = useState(autoRefreshInterval);

  // Auto-refresh countdown
  useEffect(() => {
    if (!autoRefreshEnabled) {
      setCountdown(autoRefreshInterval);
      return;
    }

    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          onRefresh();
          return autoRefreshInterval;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [autoRefreshEnabled, autoRefreshInterval, onRefresh]);

  // Reset countdown when interval changes
  useEffect(() => {
    setCountdown(autoRefreshInterval);
  }, [autoRefreshInterval]);

  // Format timestamp using UTC to avoid hydration mismatch
  const formatTimestamp = (date: Date) => {
    return formatTimestampSafe(date);
  };

  const handleRefresh = useCallback(() => {
    setCountdown(autoRefreshInterval);
    onRefresh();
  }, [autoRefreshInterval, onRefresh]);

  const buttonSize = size === "small" ? "small" : "medium";
  const fontSize = size === "small" ? "0.75rem" : "0.875rem";

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 2,
      }}
    >
      {/* Refresh button */}
      <Button
        variant="contained"
        size={buttonSize}
        onClick={handleRefresh}
        disabled={isRefreshing}
        startIcon={
          isRefreshing ? (
            <CircularProgress size={14} color="inherit" />
          ) : (
            <Refresh />
          )
        }
        sx={{
          textTransform: "none",
          fontWeight: 500,
        }}
      >
        Refresh
      </Button>

      {/* Interval selector */}
      {showIntervalSelector && onIntervalChange && (
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ fontSize, whiteSpace: "nowrap" }}
          >
            every
          </Typography>
          <Select
            value={autoRefreshInterval}
            onChange={(e) => onIntervalChange(e.target.value as number)}
            size="small"
            sx={{
              minWidth: 60,
              "& .MuiSelect-select": {
                py: 0.5,
                fontSize,
              },
            }}
          >
            {intervalOptions.map((seconds) => (
              <MenuItem key={seconds} value={seconds}>
                {seconds}s
              </MenuItem>
            ))}
          </Select>
        </Box>
      )}

      {/* Auto-refresh toggle */}
      {onAutoRefreshChange && (
        <FormControlLabel
          control={
            <Checkbox
              checked={autoRefreshEnabled}
              onChange={(e) => onAutoRefreshChange(e.target.checked)}
              size="small"
              sx={{ py: 0 }}
            />
          }
          label={
            <Typography variant="caption" sx={{ fontSize }}>
              Auto-refresh
              {autoRefreshEnabled && (
                <Typography
                  component="span"
                  sx={{
                    ml: 0.5,
                    color: nexusColors.text.tertiary,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  ({countdown}s)
                </Typography>
              )}
            </Typography>
          }
          sx={{ mr: 0 }}
        />
      )}

      {/* Last refresh timestamp */}
      {lastRefreshTime && (
        <Tooltip title="Last successful refresh" arrow>
          <Typography
            variant="caption"
            suppressHydrationWarning
            sx={{
              fontSize,
              color: nexusColors.text.tertiary,
              fontVariantNumeric: "tabular-nums",
              whiteSpace: "nowrap",
            }}
          >
            {formatTimestamp(lastRefreshTime)}
          </Typography>
        </Tooltip>
      )}
    </Box>
  );
}

/**
 * Compact refresh button for tight spaces
 */
interface CompactRefreshButtonProps {
  onRefresh: () => void;
  isRefreshing?: boolean;
  size?: "small" | "medium";
}

export function CompactRefreshButton({
  onRefresh,
  isRefreshing = false,
  size = "small",
}: CompactRefreshButtonProps) {
  return (
    <Tooltip title="Refresh data" arrow>
      <Button
        variant="outlined"
        size={size}
        onClick={onRefresh}
        disabled={isRefreshing}
        sx={{
          minWidth: 0,
          p: size === "small" ? 0.5 : 1,
        }}
      >
        {isRefreshing ? (
          <CircularProgress size={size === "small" ? 16 : 20} color="inherit" />
        ) : (
          <Refresh sx={{ fontSize: size === "small" ? 18 : 20 }} />
        )}
      </Button>
    </Tooltip>
  );
}

export default RefreshControls;
