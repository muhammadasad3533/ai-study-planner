/**
 * MetricCard - Reusable stat card for dashboard metrics
 * Server Component
 */

import { Card } from "@/components/ui";
import { cn } from "@/lib/utils";

interface MetricCardProps {
  label: string;
  value: string | number;
  sublabel?: string;
  icon: React.ReactNode;
  accent?: "blue" | "green" | "amber" | "purple";
}

const accentClasses = {
  blue: "bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400",
  green: "bg-green-50 text-green-600 dark:bg-green-950 dark:text-green-400",
  amber: "bg-amber-50 text-amber-600 dark:bg-amber-950 dark:text-amber-400",
  purple: "bg-purple-50 text-purple-600 dark:bg-purple-950 dark:text-purple-400",
};

export function MetricCard({
  label,
  value,
  sublabel,
  icon,
  accent = "blue",
}: MetricCardProps) {
  return (
    <Card className="relative overflow-hidden">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
            {label}
          </p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-foreground">
            {value}
          </p>
          {sublabel && (
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              {sublabel}
            </p>
          )}
        </div>
        <div
          className={cn(
            "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl",
            accentClasses[accent]
          )}
        >
          {icon}
        </div>
      </div>
    </Card>
  );
}
