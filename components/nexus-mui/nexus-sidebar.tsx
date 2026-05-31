"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  IconButton,
  Typography,
  Divider,
  Tooltip,
  Chip,
  Menu,
  MenuItem,
  Collapse,
  alpha,
} from "@mui/material";
import {
  Dashboard,
  MenuBook,
  Restaurant,
  Inventory2,
  TrendingUp,
  AttachMoney,
  FitnessCenter,
  AutoAwesome,
  Psychology,
  ShowChart,
  AccountBalance,
  Assessment,
  Analytics,
  Notifications as NotificationsIcon,
  BubbleChart,
  PlaylistAddCheck,
  SwapHoriz,
  Shield,
  SmartToy,
  AccountBalanceWallet,
  Receipt,
  Description,
  PieChart,
  Timeline,
  Flag,
  Gavel,
  Verified,
  People,
  AdminPanelSettings,
  Extension,
  Key,
  Terminal,
  Settings,
  ChevronLeft,
  ChevronRight,
  ExpandLess,
  ExpandMore,
  KeyboardArrowDown,
  TableChart,
  ViewList,
} from "@mui/icons-material";
import { useNexusShell, Platform, platformConfig } from "./nexus-shell-context";
import { nexusColors } from "@/theme/nexus-theme";

// Icon mapping
const iconMap: Record<string, React.ElementType> = {
  Dashboard,
  MenuBook,
  Restaurant,
  Inventory2,
  TrendingUp,
  AttachMoney,
  FitnessCenter,
  AutoAwesome,
  Psychology,
  ShowChart,
  AccountBalance,
  Assessment,
  Analytics,
  Notifications: NotificationsIcon,
  BubbleChart,
  PlaylistAddCheck,
  SwapHoriz,
  Shield,
  SmartToy,
  AccountBalanceWallet,
  Receipt,
  Description,
  PieChart,
  Timeline,
  Flag,
  Gavel,
  Verified,
  People,
  AdminPanelSettings,
  Extension,
  Key,
  Terminal,
  Settings,
  TableChart,
  ViewList,
};

const SIDEBAR_WIDTH = 240;
const SIDEBAR_COLLAPSED_WIDTH = 64;

export function NexusSidebar() {
  const {
    platform,
    setPlatform,
    platformInfo,
    sidebarCollapsed,
    toggleSidebar,
    currentPath,
    setCurrentPath,
  } = useNexusShell();

  const router = useRouter();
  const [platformMenuAnchor, setPlatformMenuAnchor] = useState<null | HTMLElement>(null);
  const [expandedSections, setExpandedSections] = useState<string[]>(["main"]);

  const handlePlatformClick = (event: React.MouseEvent<HTMLElement>) => {
    setPlatformMenuAnchor(event.currentTarget);
  };

  const handlePlatformClose = () => {
    setPlatformMenuAnchor(null);
  };

  const handlePlatformSelect = (newPlatform: Platform) => {
    setPlatform(newPlatform);
    handlePlatformClose();
  };

  const toggleSection = (sectionId: string) => {
    setExpandedSections((prev) =>
      prev.includes(sectionId)
        ? prev.filter((id) => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  const handleNavClick = (path: string) => {
    setCurrentPath(path);
    router.push(path);
  };

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: sidebarCollapsed ? SIDEBAR_COLLAPSED_WIDTH : SIDEBAR_WIDTH,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: sidebarCollapsed ? SIDEBAR_COLLAPSED_WIDTH : SIDEBAR_WIDTH,
          boxSizing: "border-box",
          transition: "width 200ms ease-in-out",
          overflowX: "hidden",
        },
      }}
    >
      {/* Logo and Platform Switcher */}
      <Box
        sx={{
          p: 2,
          display: "flex",
          alignItems: "center",
          justifyContent: sidebarCollapsed ? "center" : "space-between",
          minHeight: 56,
        }}
      >
        {sidebarCollapsed ? (
          <Tooltip title={`${platformInfo.name} - Click to switch`} placement="right">
            <IconButton
              onClick={handlePlatformClick}
              size="small"
              sx={{
                bgcolor: alpha(nexusColors.primary.main, 0.1),
                color: nexusColors.primary.main,
                "&:hover": {
                  bgcolor: alpha(nexusColors.primary.main, 0.2),
                },
              }}
            >
              <Typography variant="caption" fontWeight={700}>
                {platformInfo.shortName}
              </Typography>
            </IconButton>
          </Tooltip>
        ) : (
          <Box
            onClick={handlePlatformClick}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              cursor: "pointer",
              p: 1,
              borderRadius: 1,
              "&:hover": {
                bgcolor: alpha(nexusColors.text.primary, 0.04),
              },
            }}
          >
            <Box
              sx={{
                width: 32,
                height: 32,
                borderRadius: 1,
                bgcolor: alpha(nexusColors.primary.main, 0.1),
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Typography
                variant="caption"
                fontWeight={700}
                color="primary"
              >
                {platformInfo.shortName}
              </Typography>
            </Box>
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography variant="body2" fontWeight={600} noWrap>
                {platformInfo.name}
              </Typography>
              <Typography variant="caption" color="text.secondary" noWrap>
                {platformInfo.description}
              </Typography>
            </Box>
            <KeyboardArrowDown
              sx={{ fontSize: 16, color: "text.secondary" }}
            />
          </Box>
        )}
      </Box>

      {/* Platform Menu */}
      <Menu
        anchorEl={platformMenuAnchor}
        open={Boolean(platformMenuAnchor)}
        onClose={handlePlatformClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        transformOrigin={{ vertical: "top", horizontal: "left" }}
        PaperProps={{
          sx: { minWidth: 200 },
        }}
      >
        {(Object.keys(platformConfig) as Platform[]).map((p) => (
          <MenuItem
            key={p}
            selected={p === platform}
            onClick={() => handlePlatformSelect(p)}
            sx={{ py: 1.5 }}
          >
            <Box
              sx={{
                width: 28,
                height: 28,
                borderRadius: 0.75,
                bgcolor:
                  p === platform
                    ? alpha(nexusColors.primary.main, 0.2)
                    : alpha(nexusColors.text.primary, 0.08),
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mr: 1.5,
              }}
            >
              <Typography
                variant="caption"
                fontWeight={700}
                color={p === platform ? "primary" : "text.secondary"}
              >
                {platformConfig[p].shortName}
              </Typography>
            </Box>
            <Box>
              <Typography variant="body2" fontWeight={500}>
                {platformConfig[p].name}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {platformConfig[p].description}
              </Typography>
            </Box>
          </MenuItem>
        ))}
      </Menu>

      <Divider />

      {/* Navigation */}
      <Box sx={{ flex: 1, overflow: "auto", py: 1 }}>
        {platformInfo.navigation.map((section) => (
          <Box key={section.id} sx={{ mb: 1 }}>
            {/* Section Header */}
            {section.label && !sidebarCollapsed && (
              <ListItem
                disablePadding
                sx={{ px: 2, py: 0.5 }}
              >
                <ListItemButton
                  onClick={() => toggleSection(section.id)}
                  sx={{
                    py: 0.5,
                    px: 1,
                    minHeight: 28,
                    borderRadius: 1,
                  }}
                >
                  <ListItemText
                    primary={section.label}
                    slotProps={{
                      primary: {
                        variant: "overline",
                        sx: { letterSpacing: "0.05em" },
                      },
                    }}
                  />
                  {expandedSections.includes(section.id) ? (
                    <ExpandLess sx={{ fontSize: 16 }} />
                  ) : (
                    <ExpandMore sx={{ fontSize: 16 }} />
                  )}
                </ListItemButton>
              </ListItem>
            )}

            {/* Section Items */}
            <Collapse
              in={!section.label || expandedSections.includes(section.id)}
              timeout="auto"
            >
              <List disablePadding sx={{ px: 1 }}>
                {section.items.map((item) => {
                  const IconComponent = iconMap[item.icon] || Dashboard;
                  const isActive = currentPath === item.path;

                  return (
                    <ListItem key={item.id} disablePadding sx={{ mb: 0.25 }}>
                      <Tooltip
                        title={sidebarCollapsed ? item.label : ""}
                        placement="right"
                      >
                        <ListItemButton
                          selected={isActive}
                          onClick={() => handleNavClick(item.path)}
                          sx={{
                            minHeight: 36,
                            justifyContent: sidebarCollapsed ? "center" : "flex-start",
                            px: sidebarCollapsed ? 1 : 1.5,
                          }}
                        >
                          <ListItemIcon
                            sx={{
                              minWidth: sidebarCollapsed ? 0 : 32,
                              color: isActive ? "primary.main" : "text.secondary",
                            }}
                          >
                            <IconComponent sx={{ fontSize: 20 }} />
                          </ListItemIcon>
                          {!sidebarCollapsed && (
                            <>
                              <ListItemText
                                primary={item.label}
                                slotProps={{
                                  primary: {
                                    variant: "body2",
                                    fontWeight: isActive ? 600 : 500,
                                  },
                                }}
                              />
                              {item.badge && (
                                <Chip
                                  label={item.badge}
                                  size="small"
                                  sx={{
                                    height: 18,
                                    fontSize: "0.625rem",
                                    bgcolor: alpha(nexusColors.primary.main, 0.15),
                                    color: nexusColors.primary.light,
                                  }}
                                />
                              )}
                            </>
                          )}
                        </ListItemButton>
                      </Tooltip>
                    </ListItem>
                  );
                })}
              </List>
            </Collapse>
          </Box>
        ))}
      </Box>

      <Divider />

      {/* Collapse Toggle */}
      <Box sx={{ p: 1 }}>
        <Tooltip title={sidebarCollapsed ? "Expand" : "Collapse"} placement="right">
          <IconButton
            onClick={toggleSidebar}
            size="small"
            sx={{
              width: "100%",
              justifyContent: sidebarCollapsed ? "center" : "flex-end",
              borderRadius: 1,
            }}
          >
            {sidebarCollapsed ? (
              <ChevronRight sx={{ fontSize: 20 }} />
            ) : (
              <ChevronLeft sx={{ fontSize: 20 }} />
            )}
          </IconButton>
        </Tooltip>
      </Box>
    </Drawer>
  );
}
