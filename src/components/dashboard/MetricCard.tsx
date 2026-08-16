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
  blue: {
    icon: "bg-blue-50 text-blue-600 ring-blue-100 dark:bg-blue-950 dark:text-blue-400 dark:ring-blue-900",
    glow: "from-blue-500/5 to-transparent",
  },
  green: {
    icon: "bg-green-50 text-green-600 ring-green-100 dark:bg-green-950 dark:text-green-400 dark:ring-green-900",
    glow: "from-green-500/5 to-transparent",
  },
  amber: {
    icon: "bg-amber-50 text-amber-600 ring-amber-100 dark:bg-amber-950 dark:text-amber-400 dark:ring-amber-900",
    glow: "from-amber-500/5 to-transparent",
  },
  purple: {
    icon: "bg-purple-50 text-purple-600 ring-purple-100 dark:bg-purple-950 dark:text-purple-400 dark:ring-purple-900",
    glow: "from-purple-500/5 to-transparent",
  },
};

export function MetricCard({
  label,
  value,
  sublabel,
  icon,
  accent = "blue",
}: MetricCardProps) {
  const styles = accentClasses[accent];

  return (
    <Card className="relative overflow-hidden">
      <div
        className={cn(
          "pointer-events-none absolute inset-0 bg-gradient-to-br",
          styles.glow
        )}
        aria-hidden="true"
      />
      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-muted">{label}</p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-foreground">
            {value}
          </p>
          {sublabel && (
            <p className="mt-1 text-xs text-muted">{sublabel}</p>
          )}
        </div>
        <div
          className={cn(
            "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ring-1 ring-inset",
            styles.icon
          )}
        >
          {icon}
        </div>
      </div>
    </Card>
  );
}
