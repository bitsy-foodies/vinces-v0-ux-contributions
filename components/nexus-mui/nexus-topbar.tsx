"use client";

import React, { useState, useEffect } from "react";
import {
  AppBar,
  Toolbar,
  Box,
  IconButton,
  Typography,
  Badge,
  Tooltip,
  Tabs,
  Tab,
  Menu,
  MenuItem,
  Avatar,
  Divider,
  ListItemIcon,
  Button,
  alpha,
} from "@mui/material";
import {
  Search,
  SmartToy,
  Notifications,
  Close,
  Settings,
  Person,
  Logout,
  Circle,
} from "@mui/icons-material";
import { useNexusShell } from "./nexus-shell-context";
import { nexusColors } from "@/theme/nexus-theme";

const SIDEBAR_WIDTH = 240;
const SIDEBAR_COLLAPSED_WIDTH = 64;

export function NexusTopbar() {
  const {
    sidebarCollapsed,
    openCommandPalette,
    toggleAgentPanel,
    agentPanelOpen,
    agents,
    notifications,
    unreadCount,
    tabs,
    activeTabId,
    setActiveTab,
    closeTab,
  } = useNexusShell();

  const [currentTime, setCurrentTime] = useState<string>("");
  const [userMenuAnchor, setUserMenuAnchor] = useState<null | HTMLElement>(null);
  const [notificationsAnchor, setNotificationsAnchor] = useState<null | HTMLElement>(null);

  useEffect(() => {
    const updateTime = () => {
      setCurrentTime(
        new Date().toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const runningAgentCount = agents.filter((a) => a.status === "running").length;
  const reviewAgentCount = agents.filter((a) => a.status === "review").length;

  const handleTabChange = (_: React.SyntheticEvent, newValue: string) => {
    setActiveTab(newValue);
  };

  const handleTabClose = (event: React.MouseEvent, tabId: string) => {
    event.stopPropagation();
    closeTab(tabId);
  };

  return (
    <AppBar
      position="fixed"
      sx={{
        left: sidebarCollapsed ? SIDEBAR_COLLAPSED_WIDTH : SIDEBAR_WIDTH,
        width: `calc(100% - ${sidebarCollapsed ? SIDEBAR_COLLAPSED_WIDTH : SIDEBAR_WIDTH}px)`,
        transition: "left 200ms ease-in-out, width 200ms ease-in-out",
      }}
    >
      <Toolbar>
        {/* Command Palette Trigger */}
        <Button
          onClick={openCommandPalette}
          startIcon={<Search sx={{ fontSize: 18 }} />}
          sx={{
            color: "text.secondary",
            bgcolor: alpha(nexusColors.text.primary, 0.04),
            border: `1px solid ${nexusColors.border.subtle}`,
            borderRadius: 1,
            px: 2,
            py: 0.75,
            minWidth: 200,
            justifyContent: "flex-start",
            "&:hover": {
              bgcolor: alpha(nexusColors.text.primary, 0.08),
              borderColor: nexusColors.border.medium,
            },
          }}
        >
          <Typography variant="body2" color="text.secondary" sx={{ flex: 1, textAlign: "left" }}>
            Search...
          </Typography>
          <Typography
            variant="caption"
            sx={{
              bgcolor: alpha(nexusColors.text.primary, 0.08),
              px: 1,
              py: 0.25,
              borderRadius: 0.5,
              fontFamily: "monospace",
            }}
          >
            ⌘K
          </Typography>
        </Button>

        {/* Status Indicators */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2, ml: 3 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Circle sx={{ fontSize: 8, color: nexusColors.success.main }} />
            <Typography variant="caption" color="text.secondary">
              Markets Open
            </Typography>
          </Box>
          <Typography variant="caption" color="text.tertiary" fontFamily="monospace">
            {currentTime} ET
          </Typography>
        </Box>

        <Box sx={{ flex: 1 }} />

        {/* Agent Activity */}
        <Tooltip title="Agent Activity (⌘J)">
          <IconButton
            onClick={toggleAgentPanel}
            sx={{
              bgcolor: agentPanelOpen
                ? alpha(nexusColors.agent.main, 0.2)
                : runningAgentCount > 0
                ? alpha(nexusColors.agent.main, 0.1)
                : "transparent",
              color: agentPanelOpen || runningAgentCount > 0
                ? nexusColors.agent.main
                : "text.secondary",
              "&:hover": {
                bgcolor: alpha(nexusColors.agent.main, 0.2),
              },
            }}
          >
            <Badge
              badgeContent={runningAgentCount + reviewAgentCount}
              color="secondary"
              sx={{
                "& .MuiBadge-badge": {
                  bgcolor: reviewAgentCount > 0 ? nexusColors.warning.main : nexusColors.agent.main,
                },
              }}
            >
              <SmartToy sx={{ fontSize: 20 }} />
            </Badge>
          </IconButton>
        </Tooltip>

        {/* Notifications */}
        <Tooltip title="Notifications">
          <IconButton
            onClick={(e) => setNotificationsAnchor(e.currentTarget)}
            sx={{ ml: 1 }}
          >
            <Badge badgeContent={unreadCount} color="error">
              <Notifications sx={{ fontSize: 20 }} />
            </Badge>
          </IconButton>
        </Tooltip>

        {/* Notifications Menu */}
        <Menu
          anchorEl={notificationsAnchor}
          open={Boolean(notificationsAnchor)}
          onClose={() => setNotificationsAnchor(null)}
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
          transformOrigin={{ vertical: "top", horizontal: "right" }}
          PaperProps={{
            sx: { width: 320, maxHeight: 400 },
          }}
        >
          <Box sx={{ px: 2, py: 1.5, borderBottom: `1px solid ${nexusColors.border.subtle}` }}>
            <Typography variant="subtitle2" fontWeight={600}>
              Notifications
            </Typography>
          </Box>
          {notifications.length === 0 ? (
            <Box sx={{ py: 4, textAlign: "center" }}>
              <Typography variant="body2" color="text.secondary">
                No notifications
              </Typography>
            </Box>
          ) : (
            notifications.slice(0, 5).map((notification) => (
              <MenuItem
                key={notification.id}
                sx={{
                  py: 1.5,
                  alignItems: "flex-start",
                  bgcolor: notification.read ? "transparent" : alpha(nexusColors.primary.main, 0.04),
                }}
              >
                <Box sx={{ flex: 1 }}>
                  <Typography variant="body2" fontWeight={notification.read ? 400 : 600}>
                    {notification.title}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {notification.message}
                  </Typography>
                </Box>
              </MenuItem>
            ))
          )}
        </Menu>

        {/* User Menu */}
        <Tooltip title="Account">
          <IconButton
            onClick={(e) => setUserMenuAnchor(e.currentTarget)}
            sx={{ ml: 1 }}
          >
            <Avatar
              sx={{
                width: 28,
                height: 28,
                bgcolor: alpha(nexusColors.primary.main, 0.2),
                color: nexusColors.primary.main,
                fontSize: "0.75rem",
                fontWeight: 600,
              }}
            >
              JD
            </Avatar>
          </IconButton>
        </Tooltip>

        {/* User Menu */}
        <Menu
          anchorEl={userMenuAnchor}
          open={Boolean(userMenuAnchor)}
          onClose={() => setUserMenuAnchor(null)}
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
          transformOrigin={{ vertical: "top", horizontal: "right" }}
          PaperProps={{
            sx: { width: 200 },
          }}
        >
          <Box sx={{ px: 2, py: 1.5 }}>
            <Typography variant="body2" fontWeight={600}>
              John Doe
            </Typography>
            <Typography variant="caption" color="text.secondary">
              john@example.com
            </Typography>
          </Box>
          <Divider />
          <MenuItem>
            <ListItemIcon>
              <Person sx={{ fontSize: 18 }} />
            </ListItemIcon>
            Profile
          </MenuItem>
          <MenuItem>
            <ListItemIcon>
              <Settings sx={{ fontSize: 18 }} />
            </ListItemIcon>
            Settings
          </MenuItem>
          <Divider />
          <MenuItem>
            <ListItemIcon>
              <Logout sx={{ fontSize: 18 }} />
            </ListItemIcon>
            Sign out
          </MenuItem>
        </Menu>
      </Toolbar>

      {/* Workspace Tabs */}
      {tabs.length > 0 && (
        <Box
          sx={{
            borderTop: `1px solid ${nexusColors.border.subtle}`,
            bgcolor: nexusColors.background.default,
          }}
        >
          <Tabs
            value={activeTabId}
            onChange={handleTabChange}
            variant="scrollable"
            scrollButtons="auto"
            sx={{
              minHeight: 36,
              "& .MuiTabs-indicator": {
                height: 2,
              },
            }}
          >
            {tabs.map((tab) => (
              <Tab
                key={tab.id}
                value={tab.id}
                label={
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Typography variant="body2">{tab.label}</Typography>
                    {tab.closable !== false && (
                      <Box
                        component="span"
                        role="button"
                        tabIndex={0}
                        onClick={(e: React.MouseEvent) => handleTabClose(e, tab.id)}
                        onKeyDown={(e: React.KeyboardEvent) => {
                          if (e.key === "Enter" || e.key === " ") {
                            handleTabClose(e as unknown as React.MouseEvent, tab.id);
                          }
                        }}
                        sx={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          p: 0.25,
                          borderRadius: 0.5,
                          opacity: 0.5,
                          cursor: "pointer",
                          "&:hover": { 
                            opacity: 1,
                            bgcolor: "action.hover",
                          },
                        }}
                      >
                        <Close sx={{ fontSize: 14 }} />
                      </Box>
                    )}
                  </Box>
                }
                sx={{
                  minHeight: 36,
                  textTransform: "none",
                }}
              />
            ))}
          </Tabs>
        </Box>
      )}
    </AppBar>
  );
}
