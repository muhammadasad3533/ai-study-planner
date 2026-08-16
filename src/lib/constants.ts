/**
 * Application Routes
 */
export const ROUTES = {
  HOME: "/",
  DASHBOARD: "/dashboard",
  STUDY_PLAN: "/study-plan",
  TASKS: "/tasks",
  SUBJECTS: "/subjects",
  PROGRESS: "/progress",
  CALENDAR: "/calender",
  HEALTH: "/health",
  AI_ASSISTANT: "/ai-assistant",
  SETTINGS: "/settings",
  CREATE_PLAN: "/create-plan",
} as const;

/**
 * Navigation Menu Items
 */
export const NAV_ITEMS = [
  {
    label: "Dashboard",
    href: ROUTES.DASHBOARD,
    icon: "grid",
  },
  {
    label: "Study Plan",
    href: ROUTES.STUDY_PLAN,
    icon: "book",
  },
  {
    label: "Tasks",
    href: ROUTES.TASKS,
    icon: "checkbox",
  },
  {
    label: "Subjects",
    href: ROUTES.SUBJECTS,
    icon: "layers",
  },
  {
    label: "Progress",
    href: ROUTES.PROGRESS,
    icon: "trending-up",
  },
  {
    label: "Calendar",
    href: ROUTES.CALENDAR,
    icon: "calendar",
  },
  {
    label: "AI Assistant",
    href: ROUTES.AI_ASSISTANT,
    icon: "sparkles",
  },
  {
  label: "Health",
  href: "/health",
},
  {
    label: "Settings",
    href: ROUTES.SETTINGS,
    icon: "settings",
  },
] as const;

/**
 * Breakpoints for responsive design
 */
export const BREAKPOINTS = {
  SM: 640,   // Small (mobile landscape, tablets)
  MD: 768,   // Medium (small tablets)
  LG: 1024,  // Large (tablets landscape)
  XL: 1280,  // Extra Large (desktops)
  "2XL": 1536, // 2X Large (large desktops)
} as const;

/**
 * Study Plan Status Options
 */
export const STUDY_STATUS = {
  NOT_STARTED: "not-started",
  IN_PROGRESS: "in-progress",
  COMPLETED: "completed",
  ON_HOLD: "on-hold",
} as const;

/**
 * Task Priority Levels
 */
export const TASK_PRIORITY = {
  LOW: "low",
  MEDIUM: "medium",
  HIGH: "high",
  URGENT: "urgent",
} as const;

/**
 * Application Configuration
 */
export const APP_CONFIG = {
  NAME: "AI Study Planner",
  DESCRIPTION: "Your intelligent study planning companion",
  VERSION: "0.1.0",
} as const;
