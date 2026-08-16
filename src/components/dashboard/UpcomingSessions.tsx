/**
 * UpcomingSessions - Today's scheduled study sessions
 * Server Component
 */

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui";
import type { StudySession } from "@/lib/mock-data";

interface UpcomingSessionsProps {
  sessions: StudySession[];
}

export function UpcomingSessions({ sessions }: UpcomingSessionsProps) {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Upcoming Study Sessions</CardTitle>
        <CardDescription>Your schedule for today</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-4">
          {sessions.map((session) => (
            <li
              key={session.id}
              className="flex items-center gap-4 rounded-xl border border-gray-100 p-4 transition-colors hover:bg-gray-50 dark:border-zinc-800 dark:hover:bg-zinc-900"
            >
              <div
                className={`h-12 w-1 shrink-0 rounded-full ${session.color}`}
                aria-hidden="true"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-foreground">
                  {session.title}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {session.subject}
                </p>
              </div>
              <div className="shrink-0 text-right">
                <p className="text-sm font-semibold text-foreground">
                  {session.startTime}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {session.duration}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
