/**
 * Nexus Semantic Tokens - Workflow States
 *
 * These tokens define the semantic meaning of workflow lifecycle states,
 * used for orders, approvals, and operational processes.
 */

import { alpha } from "@mui/material/styles";

// Base colors (reference only - use semantic tokens in components)
const baseColors = {
  green: "#22c55e",
  amber: "#f59e0b",
  red: "#ef4444",
  blue: "#3b82f6",
  purple: "#a855f7",
  zinc: {
    400: "#a1a1aa",
    500: "#71717a",
  },
};

/**
 * Workflow Lifecycle States
 */
export const workflowLifecycle = {
  draft: {
    meaning: "Work in progress, not submitted",
    usage: "Unsaved changes, draft documents",
    color: baseColors.zinc[400],
    background: alpha(baseColors.zinc[400], 0.08),
    icon: "Edit",
    actionable: true,
  },
  pendingSubmission: {
    meaning: "Ready to submit, awaiting action",
    usage: "Queue items, staged changes",
    color: baseColors.blue,
    background: alpha(baseColors.blue, 0.12),
    icon: "Schedule",
    actionable: true,
  },
  submitted: {
    meaning: "Sent for processing or review",
    usage: "Submitted orders, pending requests",
    color: baseColors.blue,
    background: alpha(baseColors.blue, 0.12),
    icon: "Send",
    actionable: false,
  },
  inReview: {
    meaning: "Under human or system review",
    usage: "Approval queues, audit items",
    color: baseColors.amber,
    background: alpha(baseColors.amber, 0.12),
    icon: "RateReview",
    actionable: true,
  },
  approved: {
    meaning: "Passed review, ready to execute",
    usage: "Approved orders, validated plans",
    color: baseColors.green,
    background: alpha(baseColors.green, 0.12),
    icon: "CheckCircle",
    actionable: false,
  },
  rejected: {
    meaning: "Failed review, requires revision",
    usage: "Rejected submissions, failed validations",
    color: baseColors.red,
    background: alpha(baseColors.red, 0.12),
    icon: "Cancel",
    actionable: true,
  },
  executing: {
    meaning: "Action is being carried out",
    usage: "Processing orders, in-flight transfers",
    color: baseColors.blue,
    background: alpha(baseColors.blue, 0.12),
    icon: "PlayArrow",
    actionable: false,
  },
  executed: {
    meaning: "Action has been completed",
    usage: "Filled orders, completed transfers",
    color: baseColors.green,
    background: alpha(baseColors.green, 0.08),
    icon: "Done",
    actionable: false,
  },
  cancelled: {
    meaning: "Workflow terminated before completion",
    usage: "Cancelled orders, aborted processes",
    color: baseColors.zinc[500],
    background: alpha(baseColors.zinc[500], 0.08),
    icon: "Block",
    actionable: false,
  },
  failed: {
    meaning: "Execution encountered an error",
    usage: "Failed transactions, system errors",
    color: baseColors.red,
    background: alpha(baseColors.red, 0.12),
    icon: "Error",
    actionable: true,
  },
} as const;

/**
 * Approval States
 */
export const approvalStates = {
  preApproval: {
    meaning: "Requires approval before proceeding",
    usage: "Governance gates, compliance checks",
    color: baseColors.amber,
    background: alpha(baseColors.amber, 0.12),
    icon: "Lock",
  },
  pendingApproval: {
    meaning: "Awaiting human decision",
    usage: "Approval queues, escalated items",
    color: baseColors.amber,
    background: alpha(baseColors.amber, 0.12),
    icon: "HourglassEmpty",
  },
  conditionallyApproved: {
    meaning: "Approved with caveats or limits",
    usage: "Partial approvals, time-limited authorizations",
    color: baseColors.blue,
    background: alpha(baseColors.blue, 0.12),
    icon: "Verified",
  },
  fullyApproved: {
    meaning: "Unconditional approval granted",
    usage: "Final approvals, cleared items",
    color: baseColors.green,
    background: alpha(baseColors.green, 0.12),
    icon: "VerifiedUser",
  },
  denied: {
    meaning: "Approval request rejected",
    usage: "Denied requests, policy violations",
    color: baseColors.red,
    background: alpha(baseColors.red, 0.12),
    icon: "Cancel",
  },
} as const;

/**
 * Review Queue States
 */
export const reviewQueueStates = {
  unreviewed: {
    meaning: "Has not been seen by human",
    usage: "Queue management, workload tracking",
    color: baseColors.blue,
    background: alpha(baseColors.blue, 0.12),
    priority: "standard",
  },
  viewed: {
    meaning: "Seen but no action taken",
    usage: "Read receipts, acknowledgment tracking",
    color: baseColors.zinc[400],
    background: alpha(baseColors.zinc[400], 0.08),
    priority: "standard",
  },
  inProgress: {
    meaning: "Actively being reviewed",
    usage: "Lock indicators, concurrent editing",
    color: baseColors.amber,
    background: alpha(baseColors.amber, 0.12),
    priority: "active",
  },
  escalated: {
    meaning: "Elevated to senior reviewer",
    usage: "Complex decisions, policy exceptions",
    color: baseColors.purple,
    background: alpha(baseColors.purple, 0.12),
    priority: "high",
  },
  executiveReview: {
    meaning: "Requires executive-level approval",
    usage: "High-value decisions, strategic items",
    color: baseColors.purple,
    background: alpha(baseColors.purple, 0.16),
    priority: "critical",
  },
} as const;

/**
 * Compliance States
 */
export const complianceStates = {
  compliant: {
    meaning: "Meets all regulatory requirements",
    usage: "Compliance dashboards, audit status",
    color: baseColors.green,
    background: alpha(baseColors.green, 0.12),
    icon: "VerifiedUser",
  },
  underReview: {
    meaning: "Compliance status being evaluated",
    usage: "Pending audits, investigation states",
    color: baseColors.amber,
    background: alpha(baseColors.amber, 0.12),
    icon: "Search",
  },
  nonCompliant: {
    meaning: "Violation detected, remediation required",
    usage: "Compliance alerts, violation notices",
    color: baseColors.red,
    background: alpha(baseColors.red, 0.12),
    icon: "Report",
  },
  exempted: {
    meaning: "Requirement waived with documentation",
    usage: "Exception tracking, waiver management",
    color: baseColors.blue,
    background: alpha(baseColors.blue, 0.08),
    icon: "Rule",
  },
  expired: {
    meaning: "Compliance certification has expired",
    usage: "Renewal reminders, lapsed certifications",
    color: baseColors.amber,
    background: alpha(baseColors.amber, 0.12),
    icon: "EventBusy",
  },
} as const;

// Type exports
export type WorkflowLifecycleState = keyof typeof workflowLifecycle;
export type ApprovalState = keyof typeof approvalStates;
export type ReviewQueueState = keyof typeof reviewQueueStates;
export type ComplianceState = keyof typeof complianceStates;
