"use client";

import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
  ReactNode,
} from "react";

// ============================================================================
// Types
// ============================================================================

export type Platform = "kitchen" | "epicurus" | "abacus" | "admin";

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: "info" | "success" | "warning" | "error" | "agent";
  timestamp: Date;
  read: boolean;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export interface AgentTask {
  id: string;
  name: string;
  description: string;
  status: "running" | "paused" | "completed" | "failed" | "review";
  progress?: number;
  startedAt: Date;
  completedAt?: Date;
  platform: Platform;
}

export interface WorkspaceTab {
  id: string;
  label: string;
  path: string;
  icon?: React.ElementType;
  closable?: boolean;
}

export interface DrawerState {
  open: boolean;
  title?: string;
  content?: ReactNode;
  width?: number | string;
}

// ============================================================================
// Navigation Configuration per Platform
// ============================================================================

export interface NavItem {
  id: string;
  label: string;
  icon: string; // MUI icon name
  path: string;
  badge?: string | number;
  children?: NavItem[];
}

export interface NavSection {
  id: string;
  label?: string;
  items: NavItem[];
}

export const platformConfig: Record<
  Platform,
  {
    name: string;
    shortName: string;
    description: string;
    navigation: NavSection[];
  }
> = {
  kitchen: {
    name: "Kitchen",
    shortName: "KIT",
    description: "Recipe & Menu Intelligence",
    navigation: [
      {
        id: "main",
        items: [
          { id: "dashboard", label: "Dashboard", icon: "Dashboard", path: "/kitchen" },
          { id: "recipes", label: "Recipe Lab", icon: "MenuBook", path: "/kitchen/recipes", badge: "12" },
          { id: "menus", label: "Menu Builder", icon: "Restaurant", path: "/kitchen/menus" },
          { id: "ingredients", label: "Ingredients", icon: "Inventory2", path: "/kitchen/ingredients" },
        ],
      },
      {
        id: "analytics",
        label: "Analytics",
        items: [
          { id: "trends", label: "Trend Analysis", icon: "TrendingUp", path: "/kitchen/trends" },
          { id: "costs", label: "Cost Intelligence", icon: "AttachMoney", path: "/kitchen/costs" },
          { id: "nutrition", label: "Nutrition Intel", icon: "FitnessCenter", path: "/kitchen/nutrition" },
        ],
      },
      {
        id: "ai",
        label: "AI Tools",
        items: [
          { id: "generator", label: "Recipe Generator", icon: "AutoAwesome", path: "/kitchen/generator" },
          { id: "optimizer", label: "Menu Optimizer", icon: "Psychology", path: "/kitchen/optimizer" },
        ],
      },
    ],
  },
  epicurus: {
    name: "Epicurus",
    shortName: "EPI",
    description: "Investment Intelligence",
    navigation: [
      {
        id: "main",
        items: [
          { id: "dashboard", label: "Dashboard", icon: "Dashboard", path: "/epicurus" },
          { id: "market", label: "Market Intelligence", icon: "ShowChart", path: "/epicurus/market" },
          { id: "holdings", label: "Holdings", icon: "AccountBalance", path: "/epicurus/holdings" },
          { id: "performance", label: "Performance", icon: "Assessment", path: "/epicurus/performance" },
        ],
      },
      {
        id: "research",
        label: "Research",
        items: [
          { id: "assets", label: "Asset Intelligence", icon: "Analytics", path: "/epicurus/assets" },
          { id: "signals", label: "Signals", icon: "Notifications", path: "/epicurus/signals", badge: "3" },
          { id: "scenarios", label: "Scenarios", icon: "BubbleChart", path: "/epicurus/scenarios" },
        ],
      },
      {
        id: "execution",
        label: "Execution",
        items: [
          { id: "plans", label: "Trade Plans", icon: "PlaylistAddCheck", path: "/epicurus/plans" },
          { id: "orders", label: "Order Execution", icon: "SwapHoriz", path: "/epicurus/orders" },
          { id: "risk", label: "Risk Governance", icon: "Shield", path: "/epicurus/risk" },
        ],
      },
      {
        id: "ai",
        label: "AI Collaboration",
        items: [
          { id: "advisor", label: "AI Advisor", icon: "Psychology", path: "/epicurus/advisor" },
          { id: "agents", label: "Active Agents", icon: "SmartToy", path: "/epicurus/agents", badge: "2" },
        ],
      },
    ],
  },
  abacus: {
    name: "Abacus",
    shortName: "ABA",
    description: "Financial Operations",
    navigation: [
      {
        id: "main",
        items: [
          { id: "dashboard", label: "Dashboard", icon: "Dashboard", path: "/abacus" },
          { id: "accounts", label: "Accounts", icon: "AccountBalanceWallet", path: "/abacus/accounts" },
          { id: "transactions", label: "Transactions", icon: "Receipt", path: "/abacus/transactions" },
          { id: "reports", label: "Reports", icon: "Description", path: "/abacus/reports" },
        ],
      },
      {
        id: "planning",
        label: "Planning",
        items: [
          { id: "budgets", label: "Budgets", icon: "PieChart", path: "/abacus/budgets" },
          { id: "forecasts", label: "Forecasts", icon: "Timeline", path: "/abacus/forecasts" },
          { id: "goals", label: "Goals", icon: "Flag", path: "/abacus/goals" },
        ],
      },
      {
        id: "compliance",
        label: "Compliance",
        items: [
          { id: "tax", label: "Tax Planning", icon: "Gavel", path: "/abacus/tax" },
          { id: "audit", label: "Audit Trail", icon: "Verified", path: "/abacus/audit" },
        ],
      },
    ],
  },
  admin: {
    name: "Admin",
    shortName: "ADM",
    description: "System Administration",
    navigation: [
      {
        id: "main",
        items: [
          { id: "dashboard", label: "Dashboard", icon: "Dashboard", path: "/admin" },
          { id: "users", label: "Users", icon: "People", path: "/admin/users" },
          { id: "roles", label: "Roles & Permissions", icon: "AdminPanelSettings", path: "/admin/roles" },
        ],
      },
      {
        id: "system",
        label: "System",
        items: [
          { id: "integrations", label: "Integrations", icon: "Extension", path: "/admin/integrations" },
          { id: "api", label: "API Keys", icon: "Key", path: "/admin/api" },
          { id: "logs", label: "System Logs", icon: "Terminal", path: "/admin/logs" },
        ],
      },
      {
        id: "config",
        label: "Configuration",
        items: [
          { id: "settings", label: "Settings", icon: "Settings", path: "/admin/settings" },
          { id: "ai-config", label: "AI Configuration", icon: "Psychology", path: "/admin/ai-config" },
        ],
      },
    ],
  },
};

// ============================================================================
// Context
// ============================================================================

interface NexusShellContextValue {
  // Platform
  platform: Platform;
  setPlatform: (platform: Platform) => void;
  platformInfo: (typeof platformConfig)[Platform];

  // Sidebar
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (collapsed: boolean) => void;
  toggleSidebar: () => void;

  // Command Palette
  commandPaletteOpen: boolean;
  setCommandPaletteOpen: (open: boolean) => void;
  openCommandPalette: () => void;
  closeCommandPalette: () => void;

  // Agent Panel
  agentPanelOpen: boolean;
  setAgentPanelOpen: (open: boolean) => void;
  toggleAgentPanel: () => void;
  agents: AgentTask[];
  addAgent: (agent: Omit<AgentTask, "id" | "startedAt">) => void;
  updateAgent: (id: string, updates: Partial<AgentTask>) => void;
  removeAgent: (id: string) => void;

  // Notifications
  notifications: Notification[];
  unreadCount: number;
  addNotification: (notification: Omit<Notification, "id" | "timestamp" | "read">) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  clearNotification: (id: string) => void;

  // Workspace Tabs
  tabs: WorkspaceTab[];
  activeTabId: string | null;
  addTab: (tab: Omit<WorkspaceTab, "id">) => void;
  closeTab: (id: string) => void;
  setActiveTab: (id: string) => void;

  // Detail Drawer
  drawer: DrawerState;
  openDrawer: (title: string, content: ReactNode, width?: number | string) => void;
  closeDrawer: () => void;

  // Navigation
  currentPath: string;
  setCurrentPath: (path: string) => void;
}

const NexusShellContext = createContext<NexusShellContextValue | null>(null);

// ============================================================================
// Provider
// ============================================================================

interface NexusShellProviderProps {
  children: ReactNode;
  defaultPlatform?: Platform;
}

export function NexusShellProvider({
  children,
  defaultPlatform = "kitchen",
}: NexusShellProviderProps) {
  // Platform state
  const [platform, setPlatform] = useState<Platform>(defaultPlatform);

  // Sidebar state
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Command palette state
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);

  // Agent panel state
  const [agentPanelOpen, setAgentPanelOpen] = useState(false);
  const [agents, setAgents] = useState<AgentTask[]>([
    {
      id: "1",
      name: "Portfolio Rebalancer",
      description: "Analyzing current allocation and generating rebalance recommendations",
      status: "running",
      progress: 67,
      startedAt: new Date(Date.now() - 1000 * 60 * 5),
      platform: "epicurus",
    },
    {
      id: "2",
      name: "Market Scanner",
      description: "Scanning for opportunities in tech sector",
      status: "running",
      progress: 34,
      startedAt: new Date(Date.now() - 1000 * 60 * 2),
      platform: "epicurus",
    },
    {
      id: "3",
      name: "Risk Assessment",
      description: "Review required: High volatility detected in 3 positions",
      status: "review",
      startedAt: new Date(Date.now() - 1000 * 60 * 15),
      platform: "epicurus",
    },
  ]);

  // Notifications state
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      title: "Market Alert",
      message: "VIX spike detected - volatility increased 15%",
      type: "warning",
      timestamp: new Date(Date.now() - 1000 * 60 * 5),
      read: false,
    },
    {
      id: "2",
      title: "Agent Complete",
      message: "Portfolio optimization completed successfully",
      type: "agent",
      timestamp: new Date(Date.now() - 1000 * 60 * 30),
      read: false,
    },
  ]);

  // Workspace tabs state
  const [tabs, setTabs] = useState<WorkspaceTab[]>([
    { id: "1", label: "Dashboard", path: "/epicurus", closable: false },
    { id: "2", label: "Holdings", path: "/epicurus/holdings", closable: true },
  ]);
  const [activeTabId, setActiveTabId] = useState<string | null>("1");

  // Drawer state
  const [drawer, setDrawer] = useState<DrawerState>({ open: false });

  // Navigation state
  const [currentPath, setCurrentPath] = useState("/");

  // Derived values
  const platformInfo = platformConfig[platform];
  const unreadCount = notifications.filter((n) => !n.read).length;

  // Callbacks
  const toggleSidebar = useCallback(() => {
    setSidebarCollapsed((prev) => !prev);
  }, []);

  const openCommandPalette = useCallback(() => {
    setCommandPaletteOpen(true);
  }, []);

  const closeCommandPalette = useCallback(() => {
    setCommandPaletteOpen(false);
  }, []);

  const toggleAgentPanel = useCallback(() => {
    setAgentPanelOpen((prev) => !prev);
  }, []);

  const addAgent = useCallback(
    (agent: Omit<AgentTask, "id" | "startedAt">) => {
      const newAgent: AgentTask = {
        ...agent,
        id: Math.random().toString(36).substring(7),
        startedAt: new Date(),
      };
      setAgents((prev) => [...prev, newAgent]);
    },
    []
  );

  const updateAgent = useCallback((id: string, updates: Partial<AgentTask>) => {
    setAgents((prev) =>
      prev.map((agent) => (agent.id === id ? { ...agent, ...updates } : agent))
    );
  }, []);

  const removeAgent = useCallback((id: string) => {
    setAgents((prev) => prev.filter((agent) => agent.id !== id));
  }, []);

  const addNotification = useCallback(
    (notification: Omit<Notification, "id" | "timestamp" | "read">) => {
      const newNotification: Notification = {
        ...notification,
        id: Math.random().toString(36).substring(7),
        timestamp: new Date(),
        read: false,
      };
      setNotifications((prev) => [newNotification, ...prev]);
    },
    []
  );

  const markAsRead = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  }, []);

  const markAllAsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const clearNotification = useCallback((id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const addTab = useCallback((tab: Omit<WorkspaceTab, "id">) => {
    const newTab: WorkspaceTab = {
      ...tab,
      id: Math.random().toString(36).substring(7),
    };
    setTabs((prev) => [...prev, newTab]);
    setActiveTabId(newTab.id);
  }, []);

  const closeTab = useCallback(
    (id: string) => {
      setTabs((prev) => prev.filter((t) => t.id !== id));
      if (activeTabId === id) {
        setActiveTabId(tabs[0]?.id || null);
      }
    },
    [activeTabId, tabs]
  );

  const setActiveTab = useCallback((id: string) => {
    setActiveTabId(id);
  }, []);

  const openDrawer = useCallback(
    (title: string, content: ReactNode, width?: number | string) => {
      setDrawer({ open: true, title, content, width });
    },
    []
  );

  const closeDrawer = useCallback(() => {
    setDrawer((prev) => ({ ...prev, open: false }));
  }, []);

  const value = useMemo<NexusShellContextValue>(
    () => ({
      platform,
      setPlatform,
      platformInfo,
      sidebarCollapsed,
      setSidebarCollapsed,
      toggleSidebar,
      commandPaletteOpen,
      setCommandPaletteOpen,
      openCommandPalette,
      closeCommandPalette,
      agentPanelOpen,
      setAgentPanelOpen,
      toggleAgentPanel,
      agents,
      addAgent,
      updateAgent,
      removeAgent,
      notifications,
      unreadCount,
      addNotification,
      markAsRead,
      markAllAsRead,
      clearNotification,
      tabs,
      activeTabId,
      addTab,
      closeTab,
      setActiveTab,
      drawer,
      openDrawer,
      closeDrawer,
      currentPath,
      setCurrentPath,
    }),
    [
      platform,
      platformInfo,
      sidebarCollapsed,
      toggleSidebar,
      commandPaletteOpen,
      openCommandPalette,
      closeCommandPalette,
      agentPanelOpen,
      toggleAgentPanel,
      agents,
      addAgent,
      updateAgent,
      removeAgent,
      notifications,
      unreadCount,
      addNotification,
      markAsRead,
      markAllAsRead,
      clearNotification,
      tabs,
      activeTabId,
      addTab,
      closeTab,
      setActiveTab,
      drawer,
      openDrawer,
      closeDrawer,
      currentPath,
    ]
  );

  return (
    <NexusShellContext.Provider value={value}>
      {children}
    </NexusShellContext.Provider>
  );
}

// ============================================================================
// Hook
// ============================================================================

export function useNexusShell() {
  const context = useContext(NexusShellContext);
  if (!context) {
    throw new Error("useNexusShell must be used within a NexusShellProvider");
  }
  return context;
}
