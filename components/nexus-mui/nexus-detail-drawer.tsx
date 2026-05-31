"use client";

import React from "react";
import { Drawer, Box, Typography, IconButton, Divider } from "@mui/material";
import { Close } from "@mui/icons-material";
import { useNexusShell } from "./nexus-shell-context";
import { nexusColors } from "@/theme/nexus-theme";

export function NexusDetailDrawer() {
  const { drawer, closeDrawer } = useNexusShell();

  return (
    <Drawer
      anchor="right"
      open={drawer.open}
      onClose={closeDrawer}
      PaperProps={{
        sx: {
          width: drawer.width || 480,
          bgcolor: nexusColors.background.paper,
          borderLeft: `1px solid ${nexusColors.border.subtle}`,
        },
      }}
    >
      {/* Header */}
      <Box
        sx={{
          p: 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: `1px solid ${nexusColors.border.subtle}`,
        }}
      >
        <Typography variant="subtitle1" fontWeight={600}>
          {drawer.title || "Details"}
        </Typography>
        <IconButton size="small" onClick={closeDrawer}>
          <Close sx={{ fontSize: 18 }} />
        </IconButton>
      </Box>

      {/* Content */}
      <Box sx={{ flex: 1, overflow: "auto", p: 2 }}>{drawer.content}</Box>
    </Drawer>
  );
}
