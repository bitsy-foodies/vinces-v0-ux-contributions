"use client";

/**
 * Epicurus Dashboard - Investment Intelligence Platform
 *
 * Main dashboard for the Epicurus platform showing portfolio overview,
 * market summary, and quick actions.
 */

import { Box, Typography, Paper, alpha } from "@mui/material";
import { NexusShell } from "@/components/nexus-mui/nexus-shell";
import {
  WorkspaceGrid,
  StatCard,
  DataCard,
} from "@/components/nexus-mui/nexus-layout-primitives";
import { nexusColors } from "@/theme/nexus-theme";
import {
  TrendingUp,
  TrendingDown,
  AccountBalance,
  ShowChart,
  Assessment,
  Notifications,
} from "@mui/icons-material";

export default function EpicurusDashboard() {
  return (
    <NexusShell>
      <Box sx={{ p: 3, height: "100%", overflow: "auto" }}>
        {/* Page Header */}
        <Box sx={{ mb: 3 }}>
          <Typography
            variant="overline"
            sx={{ color: nexusColors.text.tertiary, letterSpacing: "0.1em" }}
          >
            EPICURUS / DASHBOARD
          </Typography>
          <Typography variant="h4" fontWeight={600} sx={{ mt: 0.5 }}>
            Investment Intelligence
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: nexusColors.text.secondary, mt: 1 }}
          >
            Portfolio overview, market insights, and strategic intelligence.
          </Typography>
        </Box>

        {/* Stats Overview */}
        <WorkspaceGrid columns={4} gap={2} sx={{ mb: 3 }}>
          <StatCard
            title="Total Portfolio Value"
            value="$1,247,832.45"
            change={2.4}
            trend="up"
            icon={<AccountBalance />}
          />
          <StatCard
            title="Today's P/L"
            value="+$12,456.78"
            change={1.01}
            trend="up"
            icon={<TrendingUp />}
          />
          <StatCard
            title="Open Positions"
            value="47"
            changeLabel="Across 8 accounts"
            icon={<ShowChart />}
          />
          <StatCard
            title="Pending Actions"
            value="3"
            changeLabel="Require attention"
            icon={<Notifications />}
            status="warning"
          />
        </WorkspaceGrid>

        {/* Main Content Grid */}
        <WorkspaceGrid columns={3} gap={2}>
          <DataCard
            title="Portfolio Performance"
            description="MTD returns by strategy"
            sx={{ gridColumn: "span 2" }}
          >
            <Box
              sx={{
                height: 300,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: nexusColors.text.tertiary,
                bgcolor: alpha(nexusColors.background.paper, 0.5),
                borderRadius: 1,
              }}
            >
              <Typography variant="body2">
                Performance chart placeholder
              </Typography>
            </Box>
          </DataCard>

          <DataCard
            title="Market Summary"
            description="Key indices and indicators"
          >
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {[
                { name: "S&P 500", value: "5,234.18", change: "+0.45%" },
                { name: "NASDAQ", value: "16,428.82", change: "+0.67%" },
                { name: "VIX", value: "14.32", change: "-2.1%" },
                { name: "10Y Treasury", value: "4.28%", change: "+0.02" },
              ].map((item) => (
                <Box
                  key={item.name}
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    py: 1,
                    borderBottom: `1px solid ${nexusColors.border.subtle}`,
                  }}
                >
                  <Typography variant="body2">{item.name}</Typography>
                  <Box sx={{ textAlign: "right" }}>
                    <Typography
                      variant="body2"
                      fontWeight={600}
                      sx={{ fontVariantNumeric: "tabular-nums" }}
                    >
                      {item.value}
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{
                        color: item.change.startsWith("+")
                          ? nexusColors.success.main
                          : item.change.startsWith("-")
                          ? nexusColors.error.main
                          : nexusColors.text.secondary,
                      }}
                    >
                      {item.change}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Box>
          </DataCard>

          <DataCard
            title="Recent Activity"
            description="Latest portfolio events"
            sx={{ gridColumn: "span 2" }}
          >
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              {[
                {
                  time: "2 min ago",
                  event: "Position opened",
                  detail: "AAPL 150C Dec 2026",
                },
                {
                  time: "15 min ago",
                  event: "Dividend received",
                  detail: "MSFT - $127.50",
                },
                {
                  time: "1 hour ago",
                  event: "Stop triggered",
                  detail: "TSLA position closed",
                },
                {
                  time: "3 hours ago",
                  event: "Account synced",
                  detail: "Schwab Trade 1",
                },
              ].map((item, i) => (
                <Box
                  key={i}
                  sx={{
                    display: "flex",
                    gap: 2,
                    py: 1,
                    borderBottom:
                      i < 3 ? `1px solid ${nexusColors.border.subtle}` : "none",
                  }}
                >
                  <Typography
                    variant="caption"
                    sx={{
                      color: nexusColors.text.tertiary,
                      minWidth: 80,
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {item.time}
                  </Typography>
                  <Box>
                    <Typography variant="body2" fontWeight={500}>
                      {item.event}
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{ color: nexusColors.text.secondary }}
                    >
                      {item.detail}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Box>
          </DataCard>

          <DataCard title="Quick Actions" description="Common operations">
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              {[
                "Refresh all accounts",
                "Generate daily report",
                "Review pending approvals",
                "Sync market data",
              ].map((action) => (
                <Paper
                  key={action}
                  sx={{
                    p: 1.5,
                    bgcolor: nexusColors.background.elevated,
                    cursor: "pointer",
                    "&:hover": {
                      bgcolor: alpha(nexusColors.primary.main, 0.1),
                    },
                  }}
                >
                  <Typography variant="body2">{action}</Typography>
                </Paper>
              ))}
            </Box>
          </DataCard>
        </WorkspaceGrid>
      </Box>
    </NexusShell>
  );
}
