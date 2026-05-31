/**
 * Nexus Semantic Tokens - AI/Agent States
 *
 * These tokens define the semantic meaning of AI agent states,
 * establishing a consistent UX language for human-AI collaboration.
 */

import { alpha } from "@mui/material/styles";

// Base colors (reference only - use semantic tokens in components)
const baseColors = {
  green: "#22c55e",
  amber: "#f59e0b",
  red: "#ef4444",
  blue: "#3b82f6",
  teal: "#14b8a6",
  purple: "#a855f7",
  zinc: {
    400: "#a1a1aa",
    500: "#71717a",
  },
};

/**
 * Agent Activity States
 */
export const agentActivity = {
  dormant: {
    meaning: "Agent exists but is not active",
    usage: "Inactive agent listings",
    color: baseColors.zinc[400],
    background: alpha(baseColors.zinc[400], 0.08),
    icon: "SmartToyOutlined",
    indicator: "none",
    label: "Inactive",
  },
  initializing: {
    meaning: "Agent is starting up or loading context",
    usage: "Startup sequences, context loading",
    color: baseColors.teal,
    background: alpha(baseColors.teal, 0.12),
    icon: "SmartToy",
    indicator: "spinner",
    label: "Starting...",
  },
  observing: {
    meaning: "Agent is monitoring but not acting",
    usage: "Passive monitoring, data collection",
    color: baseColors.teal,
    background: alpha(baseColors.teal, 0.08),
    icon: "Visibility",
    indicator: "pulse-subtle",
    label: "Monitoring",
  },
  analyzing: {
    meaning: "Agent is processing data or reasoning",
    usage: "Active computation, decision-making",
    color: baseColors.teal,
    background: alpha(baseColors.teal, 0.12),
    icon: "Psychology",
    indicator: "progress",
    label: "Analyzing",
  },
  executing: {
    meaning: "Agent is taking action",
    usage: "Active operations, task execution",
    color: baseColors.teal,
    background: alpha(baseColors.teal, 0.16),
    icon: "PlayArrow",
    indicator: "progress-active",
    label: "Executing",
  },
  paused: {
    meaning: "Agent activity temporarily halted",
    usage: "User-paused, rate-limited",
    color: baseColors.amber,
    background: alpha(baseColors.amber, 0.12),
    icon: "Pause",
    indicator: "static",
    label: "Paused",
  },
  completed: {
    meaning: "Agent task finished successfully",
    usage: "Completed tasks, successful runs",
    color: baseColors.green,
    background: alpha(baseColors.green, 0.12),
    icon: "CheckCircle",
    indicator: "none",
    label: "Completed",
  },
  failed: {
    meaning: "Agent encountered an error",
    usage: "Failed executions, errors",
    color: baseColors.red,
    background: alpha(baseColors.red, 0.12),
    icon: "Error",
    indicator: "none",
    label: "Failed",
  },
} as const;

/**
 * Agent Collaboration States
 */
export const agentCollaboration = {
  autonomous: {
    meaning: "Agent operating independently within policy",
    usage: "Fully automated workflows",
    color: baseColors.teal,
    background: alpha(baseColors.teal, 0.12),
    icon: "AutoMode",
    humanAction: "none",
  },
  supervised: {
    meaning: "Agent executing with human oversight",
    usage: "Monitored automation",
    color: baseColors.teal,
    background: alpha(baseColors.teal, 0.12),
    icon: "Visibility",
    humanAction: "monitor",
  },
  awaitingInput: {
    meaning: "Agent needs human guidance",
    usage: "Clarification requests, ambiguity resolution",
    color: baseColors.amber,
    background: alpha(baseColors.amber, 0.12),
    icon: "Help",
    humanAction: "provide_input",
  },
  awaitingApproval: {
    meaning: "Agent has recommendation pending human review",
    usage: "Approval queues, review requests",
    color: baseColors.amber,
    background: alpha(baseColors.amber, 0.12),
    icon: "RateReview",
    humanAction: "approve_reject",
  },
  escalated: {
    meaning: "Agent has flagged for human intervention",
    usage: "Exception handling, confidence thresholds",
    color: baseColors.purple,
    background: alpha(baseColors.purple, 0.12),
    icon: "Priority",
    humanAction: "investigate",
  },
} as const;

/**
 * Agent Confidence Levels
 */
export const agentConfidence = {
  high: {
    range: [0.9, 1.0],
    meaning: "Agent is highly confident (>90%)",
    usage: "Strong recommendations, automated actions",
    color: baseColors.green,
    background: alpha(baseColors.green, 0.12),
    icon: "CheckCircle",
    guidance: "Agent is confident. Review optional.",
    autoApproveEligible: true,
  },
  moderate: {
    range: [0.6, 0.9],
    meaning: "Agent has reasonable certainty (60-90%)",
    usage: "Suggestions requiring verification",
    color: baseColors.amber,
    background: alpha(baseColors.amber, 0.12),
    icon: "Help",
    guidance: "Agent suggests review before action.",
    autoApproveEligible: false,
  },
  low: {
    range: [0.0, 0.6],
    meaning: "Agent is uncertain (<60%)",
    usage: "Tentative suggestions, human guidance needed",
    color: baseColors.red,
    background: alpha(baseColors.red, 0.12),
    icon: "Warning",
    guidance: "Human decision recommended.",
    autoApproveEligible: false,
  },
} as const;

/**
 * Agent Review States
 */
export const agentReview = {
  notRequired: {
    meaning: "No human review needed",
    usage: "Low-risk automated actions",
    color: baseColors.zinc[400],
    background: alpha(baseColors.zinc[400], 0.08),
    icon: "CheckCircleOutline",
    actions: [],
  },
  pendingReview: {
    meaning: "Awaiting human review",
    usage: "Review queues, pending approvals",
    color: baseColors.amber,
    background: alpha(baseColors.amber, 0.12),
    icon: "RateReview",
    actions: ["approve", "reject", "modify"],
  },
  approved: {
    meaning: "Human has approved agent output",
    usage: "Approved recommendations",
    color: baseColors.green,
    background: alpha(baseColors.green, 0.12),
    icon: "CheckCircle",
    actions: ["revoke"],
  },
  rejected: {
    meaning: "Human has rejected agent output",
    usage: "Rejected recommendations",
    color: baseColors.red,
    background: alpha(baseColors.red, 0.12),
    icon: "Cancel",
    actions: ["retry", "modify"],
  },
  modified: {
    meaning: "Human has modified and approved",
    usage: "Adjusted recommendations",
    color: baseColors.blue,
    background: alpha(baseColors.blue, 0.12),
    icon: "Edit",
    actions: ["view_changes", "revoke"],
  },
} as const;

/**
 * Agent Escalation Triggers
 */
export const agentEscalation = {
  confidenceThreshold: {
    trigger: "Confidence below configured threshold",
    action: "Escalate to human review",
    automated: true,
    defaultThreshold: 0.6,
  },
  valueThreshold: {
    trigger: "Transaction value exceeds limit",
    action: "Require senior approval",
    automated: true,
    configurable: true,
  },
  anomalyDetected: {
    trigger: "Unusual pattern detected",
    action: "Flag for investigation",
    automated: true,
  },
  policyViolation: {
    trigger: "Action would violate policy",
    action: "Block and escalate",
    automated: true,
  },
  manualEscalation: {
    trigger: "Human requested escalation",
    action: "Route to specified reviewer",
    automated: false,
  },
  timeoutEscalation: {
    trigger: "No response within SLA",
    action: "Escalate to next tier",
    automated: true,
  },
} as const;

/**
 * Human-AI Collaboration Modes
 */
export const collaborationModes = {
  humanLed: {
    label: "Human-Led",
    description: "Human makes decisions, AI provides suggestions",
    agentRole: "advisor",
    approvalRequired: false,
    color: baseColors.blue,
  },
  collaborative: {
    label: "Collaborative",
    description: "AI proposes, human approves or modifies",
    agentRole: "proposer",
    approvalRequired: true,
    color: baseColors.teal,
  },
  agentLed: {
    label: "Agent-Led",
    description: "AI executes within guardrails, human monitors",
    agentRole: "executor",
    approvalRequired: false,
    color: baseColors.teal,
  },
  fullyAutonomous: {
    label: "Autonomous",
    description: "AI operates independently within policy",
    agentRole: "autonomous",
    approvalRequired: false,
    auditRequired: true,
    color: baseColors.green,
  },
} as const;

// Type exports
export type AgentActivityState = keyof typeof agentActivity;
export type AgentCollaborationState = keyof typeof agentCollaboration;
export type AgentConfidenceLevel = keyof typeof agentConfidence;
export type AgentReviewState = keyof typeof agentReview;
export type AgentEscalationType = keyof typeof agentEscalation;
export type CollaborationMode = keyof typeof collaborationModes;

// Helper function to get confidence level from score
export function getConfidenceLevel(score: number): AgentConfidenceLevel {
  if (score >= 0.9) return "high";
  if (score >= 0.6) return "moderate";
  return "low";
}

// Helper function to format confidence for display
export function formatConfidence(score: number): string {
  return `${Math.round(score * 100)}%`;
}
