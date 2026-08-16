/**
 * UpcomingDeadlines - Deadline list with priority badges
 * Server Component
 */

import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui";
import type { DashboardDeadline } from "@/lib/mock-data";

interface UpcomingDeadlinesProps {
  deadlines: DashboardDeadline[];
}

const priorityVariant = {
  low: "default" as const,
  medium: "info" as const,
  high: "warning" as const,
  urgent: "danger" as const,
};

export function UpcomingDeadlines({ deadlines }: UpcomingDeadlinesProps) {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Upcoming Deadlines</CardTitle>
        <CardDescription>Don&apos;t miss these due dates</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {deadlines.map((deadline) => (
            <li
              key={deadline.id}
              className="flex items-center justify-between gap-3 rounded-lg border border-gray-100 px-4 py-3 dark:border-zinc-800"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-foreground">
                  {deadline.title}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {deadline.subject}
                </p>
              </div>
              <div className="flex shrink-0 flex-col items-end gap-1">
                <span className="text-xs font-medium text-gray-600 dark:text-gray-300">
                  {deadline.dueDate}
                </span>
                <Badge variant={priorityVariant[deadline.priority]}>
                  {deadline.priority}
                </Badge>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
