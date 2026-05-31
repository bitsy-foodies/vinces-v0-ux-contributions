"use client";

import React, { useEffect } from "react";
import {
  Drawer,
  Box,
  Typography,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  LinearProgress,
  Chip,
  Divider,
  Tooltip,
  alpha,
} from "@mui/material";
import {
  Close,
  PlayArrow,
  Pause,
  CheckCircle,
  Error,
  Warning,
  MoreVert,
  SmartToy,
} from "@mui/icons-material";
import { useNexusShell, AgentTask } from "./nexus-shell-context";
import { nexusColors } from "@/theme/nexus-theme";

const PANEL_WIDTH = 360;

function formatTimeAgo(date: Date): string {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (seconds < 60) return `${seconds}s ago`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  return `${hours}h ago`;
}

function AgentStatusIcon({ status }: { status: AgentTask["status"] }) {
  switch (status) {
    case "running":
      return <PlayArrow sx={{ fontSize: 16, color: nexusColors.agent.main }} />;
    case "paused":
      return <Pause sx={{ fontSize: 16, color: nexusColors.warning.main }} />;
    case "completed":
      return <CheckCircle sx={{ fontSize: 16, color: nexusColors.success.main }} />;
    case "failed":
      return <Error sx={{ fontSize: 16, color: nexusColors.error.main }} />;
    case "review":
      return <Warning sx={{ fontSize: 16, color: nexusColors.warning.main }} />;
  }
}

function getStatusColor(status: AgentTask["status"]) {
  switch (status) {
    case "running":
      return nexusColors.agent.main;
    case "paused":
      return nexusColors.warning.main;
    case "completed":
      return nexusColors.success.main;
    case "failed":
      return nexusColors.error.main;
    case "review":
      return nexusColors.warning.main;
  }
}

function AgentTaskItem({ agent }: { agent: AgentTask }) {
  const statusColor = getStatusColor(agent.status);

  return (
    <ListItem
      disablePadding
      sx={{
        mb: 1,
        "&:last-child": { mb: 0 },
      }}
    >
      <ListItemButton
        sx={{
          borderRadius: 1.5,
          border: `1px solid ${nexusColors.border.subtle}`,
          bgcolor: nexusColors.background.paper,
          p: 1.5,
          flexDirection: "column",
          alignItems: "stretch",
          "&:hover": {
            borderColor: nexusColors.border.medium,
          },
        }}
      >
        {/* Header */}
        <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1, mb: 1 }}>
          <Box
            sx={{
              width: 28,
              height: 28,
              borderRadius: 1,
              bgcolor: alpha(statusColor, 0.15),
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <AgentStatusIcon status={agent.status} />
          </Box>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography variant="body2" fontWeight={600} noWrap>
              {agent.name}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Started {formatTimeAgo(agent.startedAt)}
            </Typography>
          </Box>
          <Tooltip title="More options">
            <IconButton size="small" sx={{ p: 0.5 }}>
              <MoreVert sx={{ fontSize: 16 }} />
            </IconButton>
          </Tooltip>
        </Box>

        {/* Description */}
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            mb: 1,
          }}
        >
          {agent.description}
        </Typography>

        {/* Progress */}
        {agent.status === "running" && agent.progress !== undefined && (
          <Box sx={{ mt: 0.5 }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.5 }}>
              <Typography variant="caption" color="text.secondary">
                Progress
              </Typography>
              <Typography variant="caption" fontWeight={600} color={statusColor}>
                {agent.progress}%
              </Typography>
            </Box>
            <LinearProgress
              variant="determinate"
              value={agent.progress}
              sx={{
                height: 4,
                borderRadius: 2,
                bgcolor: alpha(statusColor, 0.2),
                "& .MuiLinearProgress-bar": {
                  bgcolor: statusColor,
                },
              }}
            />
          </Box>
        )}

        {/* Review Required Badge */}
        {agent.status === "review" && (
          <Chip
            label="Review Required"
            size="small"
            sx={{
              mt: 1,
              height: 20,
              fontSize: "0.625rem",
              fontWeight: 600,
              bgcolor: alpha(nexusColors.warning.main, 0.15),
              color: nexusColors.warning.light,
            }}
          />
        )}
      </ListItemButton>
    </ListItem>
  );
}

export function NexusAgentPanel() {
  const { agentPanelOpen, setAgentPanelOpen, agents } = useNexusShell();

  // Group agents by status
  const runningAgents = agents.filter((a) => a.status === "running");
  const reviewAgents = agents.filter((a) => a.status === "review");
  const completedAgents = agents.filter(
    (a) => a.status === "completed" || a.status === "failed"
  );

  // Keyboard shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "j") {
        e.preventDefault();
        setAgentPanelOpen(!agentPanelOpen);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [agentPanelOpen, setAgentPanelOpen]);

  return (
    <Drawer
      anchor="right"
      open={agentPanelOpen}
      onClose={() => setAgentPanelOpen(false)}
      PaperProps={{
        sx: {
          width: PANEL_WIDTH,
          bgcolor: nexusColors.background.default,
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
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <Box
            sx={{
              width: 32,
              height: 32,
              borderRadius: 1,
              bgcolor: alpha(nexusColors.agent.main, 0.15),
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <SmartToy sx={{ fontSize: 18, color: nexusColors.agent.main }} />
          </Box>
          <Box>
            <Typography variant="subtitle2" fontWeight={600}>
              AI Agents
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {runningAgents.length} running
              {reviewAgents.length > 0 && ` · ${reviewAgents.length} need review`}
            </Typography>
          </Box>
        </Box>
        <IconButton size="small" onClick={() => setAgentPanelOpen(false)}>
          <Close sx={{ fontSize: 18 }} />
        </IconButton>
      </Box>

      {/* Content */}
      <Box sx={{ flex: 1, overflow: "auto", p: 2 }}>
        {/* Running */}
        {runningAgents.length > 0 && (
          <Box sx={{ mb: 3 }}>
            <Typography
              variant="overline"
              sx={{ mb: 1, display: "block", color: "text.tertiary" }}
            >
              Running ({runningAgents.length})
            </Typography>
            <List disablePadding>
              {runningAgents.map((agent) => (
                <AgentTaskItem key={agent.id} agent={agent} />
              ))}
            </List>
          </Box>
        )}

        {/* Review Required */}
        {reviewAgents.length > 0 && (
          <Box sx={{ mb: 3 }}>
            <Typography
              variant="overline"
              sx={{ mb: 1, display: "block", color: nexusColors.warning.main }}
            >
              Review Required ({reviewAgents.length})
            </Typography>
            <List disablePadding>
              {reviewAgents.map((agent) => (
                <AgentTaskItem key={agent.id} agent={agent} />
              ))}
            </List>
          </Box>
        )}

        {/* Completed */}
        {completedAgents.length > 0 && (
          <Box>
            <Typography
              variant="overline"
              sx={{ mb: 1, display: "block", color: "text.tertiary" }}
            >
              Completed ({completedAgents.length})
            </Typography>
            <List disablePadding>
              {completedAgents.map((agent) => (
                <AgentTaskItem key={agent.id} agent={agent} />
              ))}
            </List>
          </Box>
        )}

        {/* Empty State */}
        {agents.length === 0 && (
          <Box
            sx={{
              py: 6,
              textAlign: "center",
            }}
          >
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: 2,
                bgcolor: alpha(nexusColors.agent.main, 0.1),
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mx: "auto",
                mb: 2,
              }}
            >
              <SmartToy sx={{ fontSize: 24, color: nexusColors.agent.main }} />
            </Box>
            <Typography variant="body2" fontWeight={600} sx={{ mb: 0.5 }}>
              No Active Agents
            </Typography>
            <Typography variant="caption" color="text.secondary">
              AI agents will appear here when running tasks
            </Typography>
          </Box>
        )}
      </Box>

      {/* Footer */}
      <Box
        sx={{
          p: 2,
          borderTop: `1px solid ${nexusColors.border.subtle}`,
        }}
      >
        <Typography variant="caption" color="text.tertiary">
          Press{" "}
          <Box
            component="span"
            sx={{
              px: 0.75,
              py: 0.25,
              borderRadius: 0.5,
              bgcolor: alpha(nexusColors.text.primary, 0.08),
              fontFamily: "monospace",
            }}
          >
            ⌘J
          </Box>{" "}
          to toggle
        </Typography>
      </Box>
    </Drawer>
  );
}
