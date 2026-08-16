/**
 * Local mock data for dashboard display.
 * Replace with database queries when backend is connected.
 */

export interface DashboardMetric {
  label: string;
  value: string;
  sublabel?: string;
}

export interface StudySession {
  id: string;
  title: string;
  subject: string;
  startTime: string;
  duration: string;
  color: string;
}

export interface DashboardDeadline {
  id: string;
  title: string;
  subject: string;
  dueDate: string;
  priority: "low" | "medium" | "high" | "urgent";
}

export interface DashboardSubject {
  id: string;
  name: string;
  progress: number;
  tasksCompleted: number;
  tasksTotal: number;
  color: string;
}

export interface DashboardTask {
  id: string;
  title: string;
  subject: string;
  priority: "low" | "medium" | "high" | "urgent";
}

export const DASHBOARD_USER = {
  name: "Muhammad",
  dailyGoalHours: 4,
};

export const DASHBOARD_PROGRESS = {
  overall: 68,
  weeklyGoal: 20,
  weeklyCompleted: 13.5,
  streak: 7,
};

export const DASHBOARD_METRICS = {
  studyHoursToday: "2.5",
  completedTasks: 4,
  pendingTasks: 6,
};

export const UPCOMING_SESSIONS: StudySession[] = [
  {
    id: "1",
    title: "Calculus Problem Set",
    subject: "Mathematics",
    startTime: "2:00 PM",
    duration: "90 min",
    color: "bg-blue-500",
  },
  {
    id: "2",
    title: "Organic Chemistry Review",
    subject: "Chemistry",
    startTime: "4:30 PM",
    duration: "60 min",
    color: "bg-purple-500",
  },
  {
    id: "3",
    title: "World History Essay",
    subject: "History",
    startTime: "7:00 PM",
    duration: "45 min",
    color: "bg-amber-500",
  },
];

export const UPCOMING_DEADLINES: DashboardDeadline[] = [
  {
    id: "1",
    title: "Linear Algebra Quiz",
    subject: "Mathematics",
    dueDate: "Aug 18, 2026",
    priority: "high",
  },
  {
    id: "2",
    title: "Lab Report Submission",
    subject: "Chemistry",
    dueDate: "Aug 20, 2026",
    priority: "urgent",
  },
  {
    id: "3",
    title: "Research Paper Draft",
    subject: "History",
    dueDate: "Aug 22, 2026",
    priority: "medium",
  },
  {
    id: "4",
    title: "Programming Assignment",
    subject: "Computer Science",
    dueDate: "Aug 25, 2026",
    priority: "low",
  },
];

export const SUBJECT_PROGRESS: DashboardSubject[] = [
  {
    id: "1",
    name: "Mathematics",
    progress: 72,
    tasksCompleted: 18,
    tasksTotal: 25,
    color: "from-blue-500 to-blue-600",
  },
  {
    id: "2",
    name: "Chemistry",
    progress: 55,
    tasksCompleted: 11,
    tasksTotal: 20,
    color: "from-purple-500 to-purple-600",
  },
  {
    id: "3",
    name: "History",
    progress: 84,
    tasksCompleted: 21,
    tasksTotal: 25,
    color: "from-amber-500 to-amber-600",
  },
  {
    id: "4",
    name: "Computer Science",
    progress: 61,
    tasksCompleted: 14,
    tasksTotal: 23,
    color: "from-emerald-500 to-emerald-600",
  },
];

export const RECENT_COMPLETED_TASKS: DashboardTask[] = [
  { id: "1", title: "Read Chapter 7", subject: "Mathematics", priority: "medium" },
  { id: "2", title: "Practice integrals", subject: "Mathematics", priority: "high" },
  { id: "3", title: "Flashcard review", subject: "Chemistry", priority: "low" },
  { id: "4", title: "Outline essay intro", subject: "History", priority: "medium" },
];

export const PENDING_TASKS: DashboardTask[] = [
  { id: "5", title: "Complete problem set 4", subject: "Mathematics", priority: "high" },
  { id: "6", title: "Watch lecture recording", subject: "Chemistry", priority: "medium" },
  { id: "7", title: "Draft thesis statement", subject: "History", priority: "urgent" },
  { id: "8", title: "Debug sorting algorithm", subject: "Computer Science", priority: "high" },
  { id: "9", title: "Review past quizzes", subject: "Mathematics", priority: "low" },
  { id: "10", title: "Group study prep", subject: "Chemistry", priority: "medium" },
];
