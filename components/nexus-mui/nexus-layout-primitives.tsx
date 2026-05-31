"use client";

import React, { ReactNode, useState } from "react";
import {
  Box,
  Paper,
  Card,
  CardContent,
  CardHeader,
  Typography,
  IconButton,
  Collapse,
  Chip,
  Divider,
  Grid,
  alpha,
  SxProps,
  Theme,
} from "@mui/material";
import {
  ExpandMore,
  ExpandLess,
  TrendingUp,
  TrendingDown,
  TrendingFlat,
} from "@mui/icons-material";
import { nexusColors } from "@/theme/nexus-theme";

// ============================================================================
// WorkspaceGrid - Responsive grid for stat cards and widgets
// ============================================================================

interface WorkspaceGridProps {
  children: ReactNode;
  columns?: number | { xs?: number; sm?: number; md?: number; lg?: number; xl?: number };
  spacing?: number;
  sx?: SxProps<Theme>;
}

export function WorkspaceGrid({
  children,
  columns = { xs: 1, sm: 2, md: 3, lg: 4 },
  spacing = 3,
  sx,
}: WorkspaceGridProps) {
  return (
    <Grid container spacing={spacing} sx={sx}>
      {React.Children.map(children, (child) => (
        <Grid
          size={
            typeof columns === "number"
              ? { xs: 12 / columns }
              : {
                  xs: columns.xs ? 12 / columns.xs : 12,
                  sm: columns.sm ? 12 / columns.sm : undefined,
                  md: columns.md ? 12 / columns.md : undefined,
                  lg: columns.lg ? 12 / columns.lg : undefined,
                  xl: columns.xl ? 12 / columns.xl : undefined,
                }
          }
        >
          {child}
        </Grid>
      ))}
    </Grid>
  );
}

// ============================================================================
// SplitLayout - Two-column layout with configurable ratio
// ============================================================================

interface SplitLayoutProps {
  children: [ReactNode, ReactNode];
  ratio?: "1:1" | "1:2" | "2:1" | "1:3" | "3:1";
  spacing?: number;
  sx?: SxProps<Theme>;
}

export function SplitLayout({
  children,
  ratio = "2:1",
  spacing = 3,
  sx,
}: SplitLayoutProps) {
  const ratioMap: Record<string, [number, number]> = {
    "1:1": [6, 6],
    "1:2": [4, 8],
    "2:1": [8, 4],
    "1:3": [3, 9],
    "3:1": [9, 3],
  };

  const [left, right] = ratioMap[ratio] || [8, 4];

  return (
    <Grid container spacing={spacing} sx={sx}>
      <Grid size={{ xs: 12, lg: left }}>{children[0]}</Grid>
      <Grid size={{ xs: 12, lg: right }}>{children[1]}</Grid>
    </Grid>
  );
}

// ============================================================================
// WorkspaceSection - Labeled section wrapper
// ============================================================================

interface WorkspaceSectionProps {
  title?: string;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
  sx?: SxProps<Theme>;
}

export function WorkspaceSection({
  title,
  description,
  action,
  children,
  sx,
}: WorkspaceSectionProps) {
  return (
    <Box sx={{ mb: 4, ...sx }}>
      {(title || description || action) && (
        <Box
          sx={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            mb: 2,
          }}
        >
          <Box>
            {title && (
              <Typography variant="h6" fontWeight={600}>
                {title}
              </Typography>
            )}
            {description && (
              <Typography variant="body2" color="text.secondary">
                {description}
              </Typography>
            )}
          </Box>
          {action}
        </Box>
      )}
      {children}
    </Box>
  );
}

// ============================================================================
// StatCard - Metric display card with optional change indicator
// ============================================================================

interface StatCardProps {
  title: string;
  value: string | number;
  change?: number;
  changeLabel?: string;
  icon?: ReactNode;
  trend?: "up" | "down" | "flat";
  status?: "success" | "warning" | "error" | "info" | "default";
  sx?: SxProps<Theme>;
}

export function StatCard({
  title,
  value,
  change,
  changeLabel,
  icon,
  trend,
  status = "default",
  sx,
}: StatCardProps) {
  const statusColors = {
    success: nexusColors.success.main,
    warning: nexusColors.warning.main,
    error: nexusColors.error.main,
    info: nexusColors.info.main,
    default: nexusColors.text.secondary,
  };

  const trendIcon =
    trend === "up" ? (
      <TrendingUp sx={{ fontSize: 16 }} />
    ) : trend === "down" ? (
      <TrendingDown sx={{ fontSize: 16 }} />
    ) : trend === "flat" ? (
      <TrendingFlat sx={{ fontSize: 16 }} />
    ) : null;

  const trendColor =
    trend === "up"
      ? nexusColors.success.main
      : trend === "down"
      ? nexusColors.error.main
      : nexusColors.text.secondary;

  return (
    <Card sx={{ height: "100%", ...sx }}>
      <CardContent sx={{ p: 2.5, "&:last-child": { pb: 2.5 } }}>
        <Box sx={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", mb: 1.5 }}>
          <Typography variant="body2" color="text.secondary" fontWeight={500}>
            {title}
          </Typography>
          {icon && (
            <Box
              sx={{
                width: 32,
                height: 32,
                borderRadius: 1,
                bgcolor: alpha(statusColors[status], 0.1),
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: statusColors[status],
              }}
            >
              {icon}
            </Box>
          )}
        </Box>

        <Typography variant="h4" fontWeight={600} sx={{ mb: 0.5 }}>
          {value}
        </Typography>

        {(change !== undefined || changeLabel) && (
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
            {trendIcon && <Box sx={{ color: trendColor, display: "flex" }}>{trendIcon}</Box>}
            {change !== undefined && (
              <Typography
                variant="caption"
                fontWeight={600}
                sx={{ color: trendColor }}
              >
                {change > 0 ? "+" : ""}
                {change}%
              </Typography>
            )}
            {changeLabel && (
              <Typography variant="caption" color="text.secondary">
                {changeLabel}
              </Typography>
            )}
          </Box>
        )}
      </CardContent>
    </Card>
  );
}

// ============================================================================
// DataCard - Card with title, description, and content area
// ============================================================================

interface DataCardProps {
  title: string;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
  noPadding?: boolean;
  sx?: SxProps<Theme>;
}

export function DataCard({
  title,
  description,
  action,
  children,
  noPadding,
  sx,
}: DataCardProps) {
  return (
    <Card sx={{ height: "100%", display: "flex", flexDirection: "column", ...sx }}>
      <CardHeader
        title={title}
        subheader={description}
        action={action}
        slotProps={{
          title: { variant: "subtitle1", fontWeight: 600 },
          subheader: { variant: "caption" },
        }}
        sx={{ pb: 1 }}
      />
      <Divider />
      <Box sx={{ flex: 1, overflow: "auto", p: noPadding ? 0 : 2 }}>{children}</Box>
    </Card>
  );
}

// ============================================================================
// PanelCard - Collapsible panel with badge support
// ============================================================================

interface PanelCardProps {
  title: string;
  description?: string;
  badge?: string | number;
  badgeColor?: "primary" | "secondary" | "success" | "warning" | "error" | "info";
  defaultExpanded?: boolean;
  children: ReactNode;
  sx?: SxProps<Theme>;
}

export function PanelCard({
  title,
  description,
  badge,
  badgeColor = "primary",
  defaultExpanded = true,
  children,
  sx,
}: PanelCardProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);

  return (
    <Card sx={{ ...sx }}>
      <Box
        onClick={() => setExpanded(!expanded)}
        sx={{
          p: 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          cursor: "pointer",
          "&:hover": {
            bgcolor: alpha(nexusColors.text.primary, 0.02),
          },
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <Box>
            <Typography variant="subtitle2" fontWeight={600}>
              {title}
            </Typography>
            {description && (
              <Typography variant="caption" color="text.secondary">
                {description}
              </Typography>
            )}
          </Box>
          {badge !== undefined && (
            <Chip label={badge} size="small" color={badgeColor} />
          )}
        </Box>
        <IconButton size="small">
          {expanded ? <ExpandLess /> : <ExpandMore />}
        </IconButton>
      </Box>
      <Collapse in={expanded}>
        <Divider />
        <Box sx={{ p: 2 }}>{children}</Box>
      </Collapse>
    </Card>
  );
}

// ============================================================================
// StatusIndicator - Visual status badge
// ============================================================================

interface StatusIndicatorProps {
  status: "online" | "offline" | "warning" | "error" | "pending" | "success" | "info";
  label?: string;
  size?: "sm" | "md";
}

export function StatusIndicator({
  status,
  label,
  size = "sm",
}: StatusIndicatorProps) {
  const statusConfig: Record<string, { color: string; label: string }> = {
    online: { color: nexusColors.success.main, label: label || "Online" },
    success: { color: nexusColors.success.main, label: label || "Success" },
    offline: { color: nexusColors.text.tertiary, label: label || "Offline" },
    warning: { color: nexusColors.warning.main, label: label || "Warning" },
    error: { color: nexusColors.error.main, label: label || "Error" },
    pending: { color: nexusColors.info.main, label: label || "Pending" },
    info: { color: nexusColors.info.main, label: label || "Info" },
  };

  const config = statusConfig[status] || statusConfig.info;
  const dotSize = size === "sm" ? 6 : 8;

  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
      <Box
        sx={{
          width: dotSize,
          height: dotSize,
          borderRadius: "50%",
          bgcolor: config.color,
          boxShadow: `0 0 0 2px ${alpha(config.color, 0.2)}`,
        }}
      />
      <Typography
        variant={size === "sm" ? "caption" : "body2"}
        color="text.secondary"
      >
        {config.label}
      </Typography>
    </Box>
  );
}

// ============================================================================
// EmptyState - Placeholder for empty content areas
// ============================================================================

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  sx?: SxProps<Theme>;
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  sx,
}: EmptyStateProps) {
  return (
    <Box
      sx={{
        py: 6,
        px: 4,
        textAlign: "center",
        ...sx,
      }}
    >
      {icon && (
        <Box
          sx={{
            width: 48,
            height: 48,
            borderRadius: 2,
            bgcolor: alpha(nexusColors.text.primary, 0.04),
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            mx: "auto",
            mb: 2,
            color: "text.secondary",
          }}
        >
          {icon}
        </Box>
      )}
      <Typography variant="body1" fontWeight={600} sx={{ mb: 0.5 }}>
        {title}
      </Typography>
      {description && (
        <Typography variant="body2" color="text.secondary" sx={{ mb: action ? 2 : 0 }}>
          {description}
        </Typography>
      )}
      {action}
    </Box>
  );
}

// ============================================================================
// DataTable - Simple table wrapper with consistent styling
// ============================================================================

interface DataTableProps {
  headers: string[];
  children: ReactNode;
  sx?: SxProps<Theme>;
}

export function DataTable({ headers, children, sx }: DataTableProps) {
  return (
    <Box
      component="table"
      sx={{
        width: "100%",
        borderCollapse: "collapse",
        "& th, & td": {
          px: 2,
          py: 1.5,
          textAlign: "left",
          borderBottom: `1px solid ${nexusColors.border.subtle}`,
        },
        "& th": {
          fontSize: "0.75rem",
          fontWeight: 600,
          color: nexusColors.text.secondary,
          textTransform: "uppercase",
          letterSpacing: "0.05em",
        },
        "& td": {
          fontSize: "0.875rem",
        },
        "& tbody tr:hover": {
          bgcolor: alpha(nexusColors.text.primary, 0.02),
        },
        ...sx,
      }}
    >
      <thead>
        <tr>
          {headers.map((header, i) => (
            <th key={i}>{header}</th>
          ))}
        </tr>
      </thead>
      <tbody>{children}</tbody>
    </Box>
  );
}
