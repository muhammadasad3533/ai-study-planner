/**
 * TaskListCard - Displays completed or pending tasks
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
import type { DashboardTask } from "@/lib/mock-data";

interface TaskListCardProps {
  title: string;
  description: string;
  tasks: DashboardTask[];
  variant: "completed" | "pending";
}

const priorityVariant = {
  low: "default" as const,
  medium: "info" as const,
  high: "warning" as const,
  urgent: "danger" as const,
};

export function TaskListCard({
  title,
  description,
  tasks,
  variant,
}: TaskListCardProps) {
  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>{title}</CardTitle>
            <CardDescription>{description}</CardDescription>
          </div>
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-100 text-sm font-semibold text-gray-700 dark:bg-zinc-800 dark:text-gray-300">
            {tasks.length}
          </span>
        </div>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {tasks.map((task) => (
            <li
              key={task.id}
              className="flex items-start gap-3 rounded-lg border border-gray-100 p-3 dark:border-zinc-800"
            >
              <span
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                  variant === "completed"
                    ? "bg-green-100 text-green-600 dark:bg-green-950 dark:text-green-400"
                    : "border-2 border-gray-300 dark:border-zinc-600"
                }`}
                aria-hidden="true"
              >
                {variant === "completed" && (
                  <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-foreground">
                  {task.title}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {task.subject}
                </p>
              </div>
              <Badge variant={priorityVariant[task.priority]} className="shrink-0">
                {task.priority}
              </Badge>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
