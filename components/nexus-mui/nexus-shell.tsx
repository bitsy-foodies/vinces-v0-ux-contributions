"use client";

import React, { ReactNode } from "react";
import { Box, CssBaseline, ThemeProvider } from "@mui/material";
import { nexusTheme } from "@/theme/nexus-theme";
import { NexusShellProvider, Platform } from "./nexus-shell-context";
import { NexusSidebar } from "./nexus-sidebar";
import { NexusTopbar } from "./nexus-topbar";
import { NexusCommandPalette } from "./nexus-command-palette";
import { NexusAgentPanel } from "./nexus-agent-panel";
import { NexusDetailDrawer } from "./nexus-detail-drawer";
import { useNexusShell } from "./nexus-shell-context";

const SIDEBAR_WIDTH = 240;
const SIDEBAR_COLLAPSED_WIDTH = 64;
const TOPBAR_HEIGHT = 48;
const TABS_HEIGHT = 36;

// Main content wrapper that respects sidebar and topbar
function NexusMainContent({ children }: { children: ReactNode }) {
  const { sidebarCollapsed, tabs } = useNexusShell();

  const topOffset = TOPBAR_HEIGHT + (tabs.length > 0 ? TABS_HEIGHT : 0);

  return (
    <Box
      component="main"
      sx={{
        flexGrow: 1,
        ml: sidebarCollapsed
          ? `${SIDEBAR_COLLAPSED_WIDTH}px`
          : `${SIDEBAR_WIDTH}px`,
        mt: `${topOffset}px`,
        minHeight: `calc(100vh - ${topOffset}px)`,
        p: 3,
        transition: "margin-left 200ms ease-in-out",
        bgcolor: "background.default",
      }}
    >
      {children}
    </Box>
  );
}

// Shell content (needs to be inside provider)
function NexusShellContent({ children }: { children: ReactNode }) {
  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      <NexusSidebar />
      <NexusTopbar />
      <NexusMainContent>{children}</NexusMainContent>
      <NexusCommandPalette />
      <NexusAgentPanel />
      <NexusDetailDrawer />
    </Box>
  );
}

// Main shell component
interface NexusShellProps {
  children: ReactNode;
  defaultPlatform?: Platform;
}

export function NexusShell({ children, defaultPlatform = "epicurus" }: NexusShellProps) {
  return (
    <ThemeProvider theme={nexusTheme}>
      <CssBaseline />
      <NexusShellProvider defaultPlatform={defaultPlatform}>
        <NexusShellContent>{children}</NexusShellContent>
      </NexusShellProvider>
    </ThemeProvider>
  );
}

// Export all components
export { useNexusShell } from "./nexus-shell-context";
export type { Platform, Notification, AgentTask, WorkspaceTab } from "./nexus-shell-context";
export * from "./nexus-layout-primitives";
