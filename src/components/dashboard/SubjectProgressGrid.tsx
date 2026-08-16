/**
 * SubjectProgressGrid - Progress cards per subject
 * Server Component
 */

import { Card, ProgressBar } from "@/components/ui";
import type { DashboardSubject } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

interface SubjectProgressGridProps {
  subjects: DashboardSubject[];
}

export function SubjectProgressGrid({ subjects }: SubjectProgressGridProps) {
  return (
    <div>
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-foreground">Subject Progress</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Track completion across your courses
        </p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {subjects.map((subject) => (
          <Card key={subject.id} hoverable className="p-5">
            <div className="flex items-start justify-between gap-3">
              <div
                className={cn(
                  "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-sm font-bold text-white",
                  subject.color
                )}
              >
                {subject.name.charAt(0)}
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="truncate font-semibold text-foreground">
                  {subject.name}
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {subject.tasksCompleted}/{subject.tasksTotal} tasks done
                </p>
              </div>
              <span className="text-lg font-bold text-foreground">
                {subject.progress}%
              </span>
            </div>
            <ProgressBar
              value={subject.progress}
              variant={subject.progress >= 70 ? "success" : "default"}
              showLabel={false}
              className="mt-4"
            />
          </Card>
        ))}
      </div>
    </div>
  );
}
