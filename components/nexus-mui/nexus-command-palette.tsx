"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  Dialog,
  DialogContent,
  TextField,
  InputAdornment,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Box,
  Chip,
  Divider,
  alpha,
} from "@mui/material";
import {
  Search,
  Dashboard,
  ShowChart,
  AccountBalance,
  Assessment,
  PlaylistAddCheck,
  SwapHoriz,
  Shield,
  Psychology,
  Add,
  Settings,
  History,
  TrendingUp,
} from "@mui/icons-material";
import { useNexusShell, platformConfig, Platform } from "./nexus-shell-context";
import { nexusColors } from "@/theme/nexus-theme";

interface CommandItem {
  id: string;
  label: string;
  description?: string;
  icon: React.ReactNode;
  shortcut?: string;
  category: string;
  action: () => void;
}

export function NexusCommandPalette() {
  const {
    commandPaletteOpen,
    closeCommandPalette,
    platform,
    setPlatform,
    setCurrentPath,
    addTab,
  } = useNexusShell();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  // Build command list
  const commands: CommandItem[] = [
    // Navigation
    {
      id: "nav-dashboard",
      label: "Go to Dashboard",
      icon: <Dashboard sx={{ fontSize: 18 }} />,
      shortcut: "G D",
      category: "Navigation",
      action: () => {
        setCurrentPath(`/${platform}`);
        closeCommandPalette();
      },
    },
    {
      id: "nav-market",
      label: "Go to Market Intelligence",
      icon: <ShowChart sx={{ fontSize: 18 }} />,
      category: "Navigation",
      action: () => {
        setCurrentPath("/epicurus/market");
        closeCommandPalette();
      },
    },
    {
      id: "nav-holdings",
      label: "Go to Holdings",
      icon: <AccountBalance sx={{ fontSize: 18 }} />,
      shortcut: "G H",
      category: "Navigation",
      action: () => {
        setCurrentPath("/epicurus/holdings");
        closeCommandPalette();
      },
    },
    {
      id: "nav-performance",
      label: "Go to Performance",
      icon: <Assessment sx={{ fontSize: 18 }} />,
      category: "Navigation",
      action: () => {
        setCurrentPath("/epicurus/performance");
        closeCommandPalette();
      },
    },
    {
      id: "nav-plans",
      label: "Go to Trade Plans",
      icon: <PlaylistAddCheck sx={{ fontSize: 18 }} />,
      category: "Navigation",
      action: () => {
        setCurrentPath("/epicurus/plans");
        closeCommandPalette();
      },
    },
    {
      id: "nav-orders",
      label: "Go to Order Execution",
      icon: <SwapHoriz sx={{ fontSize: 18 }} />,
      category: "Navigation",
      action: () => {
        setCurrentPath("/epicurus/orders");
        closeCommandPalette();
      },
    },
    {
      id: "nav-risk",
      label: "Go to Risk Governance",
      icon: <Shield sx={{ fontSize: 18 }} />,
      category: "Navigation",
      action: () => {
        setCurrentPath("/epicurus/risk");
        closeCommandPalette();
      },
    },

    // Quick Actions
    {
      id: "action-new-plan",
      label: "Create New Trade Plan",
      description: "Start a new trade plan with AI assistance",
      icon: <Add sx={{ fontSize: 18 }} />,
      shortcut: "N P",
      category: "Quick Actions",
      action: () => {
        addTab({ label: "New Trade Plan", path: "/epicurus/plans/new", closable: true });
        closeCommandPalette();
      },
    },
    {
      id: "action-ai-advisor",
      label: "Open AI Advisor",
      description: "Get AI-powered investment insights",
      icon: <Psychology sx={{ fontSize: 18 }} />,
      shortcut: "A I",
      category: "Quick Actions",
      action: () => {
        setCurrentPath("/epicurus/advisor");
        closeCommandPalette();
      },
    },
    {
      id: "action-analyze",
      label: "Analyze Portfolio",
      description: "Run portfolio analysis with AI",
      icon: <TrendingUp sx={{ fontSize: 18 }} />,
      category: "Quick Actions",
      action: () => {
        closeCommandPalette();
      },
    },

    // Platform Switch
    ...Object.keys(platformConfig).map((p) => ({
      id: `platform-${p}`,
      label: `Switch to ${platformConfig[p as Platform].name}`,
      description: platformConfig[p as Platform].description,
      icon: (
        <Box
          sx={{
            width: 18,
            height: 18,
            borderRadius: 0.5,
            bgcolor: alpha(nexusColors.primary.main, 0.2),
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Typography variant="caption" fontWeight={700} color="primary" sx={{ fontSize: 8 }}>
            {platformConfig[p as Platform].shortName}
          </Typography>
        </Box>
      ),
      category: "Platforms",
      action: () => {
        setPlatform(p as Platform);
        setCurrentPath(`/${p}`);
        closeCommandPalette();
      },
    })),

    // Settings
    {
      id: "settings",
      label: "Open Settings",
      icon: <Settings sx={{ fontSize: 18 }} />,
      shortcut: "⌘ ,",
      category: "Settings",
      action: () => {
        closeCommandPalette();
      },
    },

    // Recent
    {
      id: "recent-1",
      label: "AAPL Position Analysis",
      description: "Viewed 2 hours ago",
      icon: <History sx={{ fontSize: 18 }} />,
      category: "Recent",
      action: () => {
        closeCommandPalette();
      },
    },
    {
      id: "recent-2",
      label: "Q4 Rebalancing Plan",
      description: "Edited yesterday",
      icon: <History sx={{ fontSize: 18 }} />,
      category: "Recent",
      action: () => {
        closeCommandPalette();
      },
    },
  ];

  // Filter commands based on search
  const filteredCommands = searchQuery
    ? commands.filter(
        (cmd) =>
          cmd.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
          cmd.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          cmd.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : commands;

  // Group commands by category
  const groupedCommands = filteredCommands.reduce(
    (acc, cmd) => {
      if (!acc[cmd.category]) {
        acc[cmd.category] = [];
      }
      acc[cmd.category].push(cmd);
      return acc;
    },
    {} as Record<string, CommandItem[]>
  );

  // Flatten for keyboard navigation
  const flatCommands = Object.values(groupedCommands).flat();

  // Keyboard navigation
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!commandPaletteOpen) return;

      switch (e.key) {
        case "ArrowDown":
          e.preventDefault();
          setSelectedIndex((prev) => (prev + 1) % flatCommands.length);
          break;
        case "ArrowUp":
          e.preventDefault();
          setSelectedIndex((prev) => (prev - 1 + flatCommands.length) % flatCommands.length);
          break;
        case "Enter":
          e.preventDefault();
          if (flatCommands[selectedIndex]) {
            flatCommands[selectedIndex].action();
          }
          break;
        case "Escape":
          closeCommandPalette();
          break;
      }
    },
    [commandPaletteOpen, flatCommands, selectedIndex, closeCommandPalette]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  // Global keyboard shortcut to open
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        if (commandPaletteOpen) {
          closeCommandPalette();
        } else {
          setSearchQuery("");
          setSelectedIndex(0);
        }
      }
    };
    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, [commandPaletteOpen, closeCommandPalette]);

  // Reset selection when search changes
  useEffect(() => {
    setSelectedIndex(0);
  }, [searchQuery]);

  let currentIndex = 0;

  return (
    <Dialog
      open={commandPaletteOpen}
      onClose={closeCommandPalette}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          bgcolor: nexusColors.background.elevated,
          border: `1px solid ${nexusColors.border.medium}`,
          borderRadius: 2,
          overflow: "hidden",
        },
      }}
      sx={{
        "& .MuiBackdrop-root": {
          bgcolor: alpha("#000", 0.7),
          backdropFilter: "blur(4px)",
        },
      }}
    >
      <Box sx={{ p: 2, borderBottom: `1px solid ${nexusColors.border.subtle}` }}>
        <TextField
          autoFocus
          fullWidth
          placeholder="Search commands, navigation, or actions..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          variant="standard"
          InputProps={{
            disableUnderline: true,
            startAdornment: (
              <InputAdornment position="start">
                <Search sx={{ color: "text.secondary" }} />
              </InputAdornment>
            ),
            sx: {
              fontSize: "1rem",
            },
          }}
        />
      </Box>

      <DialogContent sx={{ p: 0, maxHeight: 400 }}>
        {Object.entries(groupedCommands).map(([category, items]) => (
          <Box key={category}>
            <Typography
              variant="overline"
              sx={{
                px: 2,
                py: 1,
                display: "block",
                color: "text.tertiary",
              }}
            >
              {category}
            </Typography>
            <List disablePadding>
              {items.map((item) => {
                const itemIndex = currentIndex++;
                const isSelected = itemIndex === selectedIndex;

                return (
                  <ListItem key={item.id} disablePadding>
                    <ListItemButton
                      selected={isSelected}
                      onClick={item.action}
                      sx={{
                        px: 2,
                        py: 1,
                        "&.Mui-selected": {
                          bgcolor: alpha(nexusColors.primary.main, 0.1),
                        },
                      }}
                    >
                      <ListItemIcon sx={{ minWidth: 36, color: "text.secondary" }}>
                        {item.icon}
                      </ListItemIcon>
                      <ListItemText
                        primary={item.label}
                        secondary={item.description}
                        slotProps={{
                          primary: {
                            variant: "body2",
                            fontWeight: 500,
                          },
                          secondary: {
                            variant: "caption",
                          },
                        }}
                      />
                      {item.shortcut && (
                        <Chip
                          label={item.shortcut}
                          size="small"
                          sx={{
                            height: 20,
                            fontSize: "0.625rem",
                            fontFamily: "monospace",
                            bgcolor: alpha(nexusColors.text.primary, 0.08),
                          }}
                        />
                      )}
                    </ListItemButton>
                  </ListItem>
                );
              })}
            </List>
            <Divider />
          </Box>
        ))}

        {flatCommands.length === 0 && (
          <Box sx={{ py: 6, textAlign: "center" }}>
            <Typography variant="body2" color="text.secondary">
              No results found for &quot;{searchQuery}&quot;
            </Typography>
          </Box>
        )}
      </DialogContent>

      <Box
        sx={{
          px: 2,
          py: 1.5,
          borderTop: `1px solid ${nexusColors.border.subtle}`,
          display: "flex",
          alignItems: "center",
          gap: 2,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
          <Chip label="↑↓" size="small" sx={{ height: 18, fontSize: "0.625rem" }} />
          <Typography variant="caption" color="text.secondary">
            Navigate
          </Typography>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
          <Chip label="↵" size="small" sx={{ height: 18, fontSize: "0.625rem" }} />
          <Typography variant="caption" color="text.secondary">
            Select
          </Typography>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
          <Chip label="esc" size="small" sx={{ height: 18, fontSize: "0.625rem" }} />
          <Typography variant="caption" color="text.secondary">
            Close
          </Typography>
        </Box>
      </Box>
    </Dialog>
  );
}
