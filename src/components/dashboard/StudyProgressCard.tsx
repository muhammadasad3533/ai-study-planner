/**
 * StudyProgressCard - Overall study progress overview
 * Server Component
 */

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  ProgressBar,
} from "@/components/ui";

interface StudyProgressCardProps {
  overallProgress: number;
  weeklyCompleted: number;
  weeklyGoal: number;
  streak: number;
}

export function StudyProgressCard({
  overallProgress,
  weeklyCompleted,
  weeklyGoal,
  streak,
}: StudyProgressCardProps) {
  const weeklyPercent = Math.round((weeklyCompleted / weeklyGoal) * 100);

  return (
    <Card>
      <CardHeader className="border-none pb-0">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle>Study Progress</CardTitle>
            <CardDescription>
              Your overall performance this week
            </CardDescription>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1 text-sm font-medium text-orange-700 dark:bg-orange-950 dark:text-orange-300">
            <svg
              className="h-4 w-4"
              fill="currentColor"
              viewBox="0 0 20 20"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z"
                clipRule="evenodd"
              />
            </svg>
            {streak}-day streak
          </div>
        </div>
      </CardHeader>
      <CardContent className="mt-6">
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <ProgressBar
              value={overallProgress}
              variant={overallProgress >= 70 ? "success" : "default"}
            />
            <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
              Overall plan completion
            </p>
          </div>
          <div>
            <ProgressBar
              value={weeklyPercent}
              variant={weeklyPercent >= 80 ? "success" : "warning"}
            />
            <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
              {weeklyCompleted}h of {weeklyGoal}h weekly goal
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
