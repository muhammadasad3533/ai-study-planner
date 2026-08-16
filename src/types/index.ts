/**
 * Common TypeScript types and interfaces for the application
 */

/**
 * Navigation Item Type
 */
export interface NavItem {
  label: string;
  href: string;
  icon: string;
}

/**
 * Study Plan Type
 */
export interface StudyPlan {
  id: string;
  title: string;
  description: string;
  subject: string;
  status: "not-started" | "in-progress" | "completed" | "on-hold";
  startDate: Date;
  endDate: Date;
  progress: number; // 0-100
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Task Type
 */
export interface Task {
  id: string;
  title: string;
  description: string;
  planId: string;
  priority: "low" | "medium" | "high" | "urgent";
  status: "not-started" | "in-progress" | "completed";
  dueDate: Date;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Subject Type
 */
export interface Subject {
  id: string;
  name: string;
  description: string;
  color: string;
  icon: string;
  progress: number;
  tasksCount: number;
  createdAt: Date;
}

/**
 * Progress Entry Type
 */
export interface ProgressEntry {
  id: string;
  date: Date;
  subjectId: string;
  tasksCompleted: number;
  hoursSpent: number;
  notes: string;
}

/**
 * User Preferences Type
 */
export interface UserPreferences {
  theme: "light" | "dark" | "system";
  language: string;
  studyReminders: boolean;
  emailNotifications: boolean;
  dailyGoalHours: number;
}

/**
 * API Response Type
 */
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

/**
 * Pagination Type
 */
export interface PaginationParams {
  page: number;
  limit: number;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}

/**
 * Paginated Response Type
 */
export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
