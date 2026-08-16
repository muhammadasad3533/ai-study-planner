/**
 * Dashboard Page
 * Server Component - Main study planner overview
 */

import {
  WelcomeSection,
  MetricCard,
  StudyProgressCard,
  TaskListCard,
  UpcomingSessions,
  SubjectProgressGrid,
  UpcomingDeadlines,
  QuickActions,
} from "@/components/dashboard";
import {
  DASHBOARD_USER,
  DASHBOARD_PROGRESS,
  DASHBOARD_METRICS,
  UPCOMING_SESSIONS,
  UPCOMING_DEADLINES,
  SUBJECT_PROGRESS,
  RECENT_COMPLETED_TASKS,
  PENDING_TASKS,
} from "@/lib/mock-data";
import { formatDate } from "@/lib/utils";

function getTodayInfo() {
  const today = new Date();
  return {
    formattedDate: formatDate(today),
    dayOfWeek: today.toLocaleDateString("en-US", { weekday: "long" }),
  };
}

export default function DashboardPage() {
  const { formattedDate, dayOfWeek } = getTodayInfo();

  return (
    <div className="space-y-6 lg:space-y-8">
      {/* Welcome + Quick Actions */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <WelcomeSection
            userName={DASHBOARD_USER.name}
            formattedDate={formattedDate}
            dayOfWeek={dayOfWeek}
          />
        </div>
        <QuickActions />
      </div>

      {/* Key Metrics */}
      <section aria-label="Today's metrics">
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-foreground">
            Today at a Glance
          </h2>
          <p className="text-sm text-muted">
            Your daily study snapshot
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <MetricCard
            label="Today's Study Hours"
            value={`${DASHBOARD_METRICS.studyHoursToday}h`}
            sublabel={`Goal: ${DASHBOARD_USER.dailyGoalHours}h`}
            accent="blue"
            icon={
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            }
          />
          <MetricCard
            label="Completed Tasks"
            value={DASHBOARD_METRICS.completedTasks}
            sublabel="Finished today"
            accent="green"
            icon={
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            }
          />
          <MetricCard
            label="Pending Tasks"
            value={DASHBOARD_METRICS.pendingTasks}
            sublabel="Remaining today"
            accent="amber"
            icon={
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            }
          />
        </div>
      </section>

      {/* Study Progress */}
      <StudyProgressCard
        overallProgress={DASHBOARD_PROGRESS.overall}
        weeklyCompleted={DASHBOARD_PROGRESS.weeklyCompleted}
        weeklyGoal={DASHBOARD_PROGRESS.weeklyGoal}
        streak={DASHBOARD_PROGRESS.streak}
      />

      {/* Sessions & Deadlines */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <UpcomingSessions sessions={UPCOMING_SESSIONS} />
        <UpcomingDeadlines deadlines={UPCOMING_DEADLINES} />
      </div>

      {/* Subject Progress */}
      <SubjectProgressGrid subjects={SUBJECT_PROGRESS} />

      {/* Task Lists */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <TaskListCard
          title="Completed Tasks"
          description="What you've accomplished today"
          tasks={RECENT_COMPLETED_TASKS}
          variant="completed"
        />
        <TaskListCard
          title="Pending Tasks"
          description="Still on your plate"
          tasks={PENDING_TASKS}
          variant="pending"
        />
      </div>
    </div>
  );
}
