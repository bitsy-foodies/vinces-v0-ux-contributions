"use client";

import React from "react";
import {
  Box,
  Typography,
  Button,
  Chip,
  LinearProgress,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  IconButton,
  Stack,
  alpha,
} from "@mui/material";
import {
  Dashboard as DashboardIcon,
  TrendingUp,
  TrendingDown,
  SmartToy,
  AccountBalance,
  Shield,
  Visibility,
  Refresh,
  CheckCircle,
  Warning,
  Error as ErrorIcon,
  Bolt,
  Timeline,
} from "@mui/icons-material";
import {
  NexusShell,
  WorkspaceGrid,
  WorkspaceSection,
  StatCard,
  DataCard,
  PanelCard,
  SplitLayout,
  StatusIndicator,
} from "@/components/nexus-mui";

export default function NexusDashboard() {
  return (
    <NexusShell defaultPlatform="epicurus">
      <MissionControlDashboard />
    </NexusShell>
  );
}

function MissionControlDashboard() {
  return (
    <Box sx={{ height: "100%", overflow: "auto", pb: 6 }}>
      {/* Header stats */}
      <WorkspaceSection sx={{ pt: 2 }}>
        <WorkspaceGrid columns={4}>
          <StatCard
            label="Portfolio Value"
            value="$24.8M"
            change="+2.34% today"
            changeType="positive"
            icon={<AccountBalance sx={{ fontSize: 20, color: "text.secondary" }} />}
          />
          <StatCard
            label="Active Agents"
            value="12"
            change="3 pending review"
            changeType="neutral"
            icon={<SmartToy sx={{ fontSize: 20, color: "secondary.main" }} />}
          />
          <StatCard
            label="Open Positions"
            value="47"
            change="5 new today"
            changeType="neutral"
            icon={<DashboardIcon sx={{ fontSize: 20, color: "text.secondary" }} />}
          />
          <StatCard
            label="Risk Score"
            value="72"
            change="Within limits"
            changeType="positive"
            icon={<Shield sx={{ fontSize: 20, color: "success.main" }} />}
          />
        </WorkspaceGrid>
      </WorkspaceSection>

      {/* Main content */}
      <Box sx={{ px: 3, mt: 3 }}>
        <SplitLayout ratio="2:1">
          {/* Left column - Activity and alerts */}
          <Stack spacing={3}>
            {/* Agent Activity Summary */}
            <DataCard
              title="Agent Activity"
              description="AI workflows in progress"
              actions={
                <Button size="small" sx={{ fontSize: "0.75rem" }}>
                  View All
                </Button>
              }
            >
              <Stack spacing={1.5}>
                <AgentActivityRow
                  name="Market Scanner"
                  task="Scanning for arbitrage opportunities in ETH/BTC pairs"
                  status="running"
                  progress={67}
                />
                <AgentActivityRow
                  name="Risk Analyst"
                  task="Portfolio rebalancing proposal ready for review"
                  status="review"
                />
                <AgentActivityRow
                  name="Trade Executor"
                  task="Executed 12 orders in batch queue"
                  status="completed"
                />
              </Stack>
            </DataCard>

            {/* Active Alerts */}
            <DataCard
              title="Active Alerts"
              description="Issues requiring attention"
              actions={
                <Chip
                  label="3 critical"
                  size="small"
                  sx={{
                    height: 20,
                    fontSize: "0.625rem",
                    bgcolor: (theme) => alpha(theme.palette.warning.main, 0.1),
                    color: "warning.main",
                  }}
                />
              }
              noPadding
            >
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontSize: "0.75rem", py: 1 }}>Alert</TableCell>
                    <TableCell sx={{ fontSize: "0.75rem", py: 1 }}>Source</TableCell>
                    <TableCell sx={{ fontSize: "0.75rem", py: 1 }}>Time</TableCell>
                    <TableCell sx={{ fontSize: "0.75rem", py: 1, width: 80 }}>Action</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  <AlertRow
                    severity="critical"
                    message="Portfolio variance exceeds 2σ threshold"
                    source="Risk Engine"
                    time="2m ago"
                  />
                  <AlertRow
                    severity="warning"
                    message="Unusual volume detected in NVDA positions"
                    source="Market Scanner"
                    time="15m ago"
                  />
                  <AlertRow
                    severity="info"
                    message="Scheduled rebalancing window approaching"
                    source="Scheduler"
                    time="1h ago"
                  />
                </TableBody>
              </Table>
            </DataCard>

            {/* Recent Activity Log */}
            <DataCard
              title="Activity Log"
              description="Recent system events"
              actions={
                <IconButton size="small" sx={{ width: 28, height: 28 }}>
                  <Refresh sx={{ fontSize: 14 }} />
                </IconButton>
              }
            >
              <Stack spacing={1}>
                <ActivityLogItem
                  icon={<CheckCircle sx={{ fontSize: 14, color: "success.main" }} />}
                  message="Order filled: Buy 500 AAPL @ $178.50"
                  time="2 min ago"
                />
                <ActivityLogItem
                  icon={<SmartToy sx={{ fontSize: 14, color: "secondary.main" }} />}
                  message="Agent 'News Aggregator' completed task"
                  time="10 min ago"
                />
                <ActivityLogItem
                  icon={<Bolt sx={{ fontSize: 14, color: "warning.main" }} />}
                  message="Risk limit updated for sector exposure"
                  time="25 min ago"
                />
                <ActivityLogItem
                  icon={<Timeline sx={{ fontSize: 14, color: "primary.main" }} />}
                  message="Market data feed reconnected"
                  time="1 hour ago"
                />
              </Stack>
            </DataCard>
          </Stack>

          {/* Right column - Quick stats and positions */}
          <Stack spacing={3}>
            {/* System Health */}
            <PanelCard
              title="System Health"
              badge={<StatusIndicator status="success" label="Operational" size="sm" />}
            >
              <Stack spacing={1.5}>
                <HealthMetric label="API Latency" value="12ms" status="success" />
                <HealthMetric label="Data Feed" value="Live" status="success" />
                <HealthMetric label="Agent Pool" value="11/12 active" status="success" />
                <HealthMetric label="Queue Depth" value="23 tasks" status="warning" />
              </Stack>
            </PanelCard>

            {/* Top Movers */}
            <DataCard title="Top Movers" description="Positions with largest changes">
              <Stack spacing={1}>
                <PositionRow symbol="NVDA" name="NVIDIA Corp" change={5.67} value="$2.4M" />
                <PositionRow symbol="TSLA" name="Tesla Inc" change={-3.21} value="$1.8M" />
                <PositionRow symbol="AAPL" name="Apple Inc" change={1.45} value="$3.2M" />
                <PositionRow symbol="MSFT" name="Microsoft" change={0.89} value="$2.9M" />
              </Stack>
            </DataCard>

            {/* Pending Reviews */}
            <PanelCard
              title="Pending Reviews"
              badge={
                <Chip
                  label="7 items"
                  size="small"
                  sx={{
                    height: 18,
                    fontSize: "0.625rem",
                    bgcolor: (theme) => alpha(theme.palette.warning.main, 0.1),
                    color: "warning.main",
                  }}
                />
              }
            >
              <Stack spacing={1}>
                <ReviewItem title="Rebalancing Proposal" agent="Risk Analyst" priority="high" />
                <ReviewItem title="New Trade Signal" agent="Alpha Generator" priority="medium" />
                <ReviewItem title="Exposure Adjustment" agent="Portfolio Manager" priority="low" />
              </Stack>
            </PanelCard>
          </Stack>
        </SplitLayout>
      </Box>
    </Box>
  );
}

// Sub-components for the dashboard

function AgentActivityRow({
  name,
  task,
  status,
  progress,
}: {
  name: string;
  task: string;
  status: "running" | "review" | "completed";
  progress?: number;
}) {
  const statusColors = {
    running: "secondary.main",
    review: "warning.main",
    completed: "success.main",
  };

  const statusBgColors = {
    running: (theme: any) => alpha(theme.palette.secondary.main, 0.1),
    review: (theme: any) => alpha(theme.palette.warning.main, 0.1),
    completed: (theme: any) => alpha(theme.palette.success.main, 0.1),
  };

  const statusLabels = {
    running: "Running",
    review: "Needs Review",
    completed: "Completed",
  };

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "flex-start",
        gap: 1.5,
        p: 1,
        borderRadius: 1,
        "&:hover": { bgcolor: "action.hover" },
        transition: "background-color 150ms",
      }}
    >
      <Box
        sx={{
          width: 32,
          height: 32,
          borderRadius: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          bgcolor: statusBgColors[status],
        }}
      >
        <SmartToy sx={{ fontSize: 16, color: statusColors[status] }} />
      </Box>
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1 }}>
          <Typography variant="body2" fontWeight={500}>
            {name}
          </Typography>
          <Chip
            label={statusLabels[status]}
            size="small"
            variant="outlined"
            sx={{
              height: 18,
              fontSize: "0.625rem",
              color: statusColors[status],
              borderColor: (theme) => alpha(theme.palette[status === "running" ? "secondary" : status === "review" ? "warning" : "success"].main, 0.3),
            }}
          />
        </Box>
        <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 0.25 }} noWrap>
          {task}
        </Typography>
        {progress !== undefined && (
          <LinearProgress
            variant="determinate"
            value={progress}
            sx={{ mt: 1, height: 4, borderRadius: 1 }}
          />
        )}
      </Box>
    </Box>
  );
}

function AlertRow({
  severity,
  message,
  source,
  time,
}: {
  severity: "critical" | "warning" | "info";
  message: string;
  source: string;
  time: string;
}) {
  const severityColors = {
    critical: "error.main",
    warning: "warning.main",
    info: "primary.main",
  };

  return (
    <TableRow sx={{ "&:hover": { bgcolor: "action.hover" } }}>
      <TableCell sx={{ py: 1 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Box
            sx={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              bgcolor: severityColors[severity],
            }}
          />
          <Typography variant="caption" noWrap sx={{ maxWidth: 200 }}>
            {message}
          </Typography>
        </Box>
      </TableCell>
      <TableCell sx={{ py: 1 }}>
        <Typography variant="caption" color="text.secondary">
          {source}
        </Typography>
      </TableCell>
      <TableCell sx={{ py: 1 }}>
        <Typography variant="caption" color="text.secondary">
          {time}
        </Typography>
      </TableCell>
      <TableCell sx={{ py: 1 }}>
        <Button size="small" startIcon={<Visibility sx={{ fontSize: 12 }} />} sx={{ fontSize: "0.75rem", minWidth: 0, px: 1 }}>
          View
        </Button>
      </TableCell>
    </TableRow>
  );
}

function ActivityLogItem({
  icon,
  message,
  time,
}: {
  icon: React.ReactNode;
  message: string;
  time: string;
}) {
  return (
    <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1, py: 0.5 }}>
      <Box sx={{ mt: 0.25 }}>{icon}</Box>
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography variant="caption">{message}</Typography>
        <Typography variant="caption" color="text.tertiary" sx={{ display: "block", fontSize: "0.625rem" }}>
          {time}
        </Typography>
      </Box>
    </Box>
  );
}

function HealthMetric({
  label,
  value,
  status,
}: {
  label: string;
  value: string;
  status: "success" | "warning" | "error";
}) {
  const statusColors = {
    success: "success.main",
    warning: "warning.main",
    error: "error.main",
  };

  return (
    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <Typography variant="caption" color="text.secondary">
        {label}
      </Typography>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <Typography variant="caption" fontWeight={500}>
          {value}
        </Typography>
        <Box
          sx={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            bgcolor: statusColors[status],
          }}
        />
      </Box>
    </Box>
  );
}

function PositionRow({
  symbol,
  name,
  change,
  value,
}: {
  symbol: string;
  name: string;
  change: number;
  value: string;
}) {
  const isPositive = change >= 0;

  return (
    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", py: 0.5 }}>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <Box
          sx={{
            width: 32,
            height: 32,
            borderRadius: 1,
            bgcolor: "action.hover",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Typography variant="caption" fontWeight={500} sx={{ fontSize: "0.625rem" }}>
            {symbol}
          </Typography>
        </Box>
        <Box>
          <Typography variant="caption" fontWeight={500}>
            {symbol}
          </Typography>
          <Typography variant="caption" color="text.secondary" sx={{ display: "block", fontSize: "0.625rem" }}>
            {name}
          </Typography>
        </Box>
      </Box>
      <Box sx={{ textAlign: "right" }}>
        <Typography variant="caption" fontWeight={500}>
          {value}
        </Typography>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            gap: 0.25,
            color: isPositive ? "success.main" : "error.main",
          }}
        >
          {isPositive ? <TrendingUp sx={{ fontSize: 12 }} /> : <TrendingDown sx={{ fontSize: 12 }} />}
          <Typography variant="caption" sx={{ fontSize: "0.625rem" }}>
            {Math.abs(change)}%
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}

function ReviewItem({
  title,
  agent,
  priority,
}: {
  title: string;
  agent: string;
  priority: "high" | "medium" | "low";
}) {
  const priorityColors = {
    high: "error.main",
    medium: "warning.main",
    low: "text.secondary",
  };

  const priorityBorderColors = {
    high: (theme: any) => alpha(theme.palette.error.main, 0.3),
    medium: (theme: any) => alpha(theme.palette.warning.main, 0.3),
    low: "divider",
  };

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        py: 1,
        px: 1,
        borderRadius: 1,
        "&:hover": { bgcolor: "action.hover" },
        cursor: "pointer",
        transition: "background-color 150ms",
      }}
    >
      <Box>
        <Typography variant="caption" fontWeight={500}>
          {title}
        </Typography>
        <Typography variant="caption" color="text.secondary" sx={{ display: "block", fontSize: "0.625rem" }}>
          From: {agent}
        </Typography>
      </Box>
      <Chip
        label={priority}
        size="small"
        variant="outlined"
        sx={{
          height: 18,
          fontSize: "0.625rem",
          color: priorityColors[priority],
          borderColor: priorityBorderColors[priority],
        }}
      />
    </Box>
  );
}
