/**
 * QuickActions - Create plan and AI assistant shortcuts
 * Server Component
 */

import Link from "next/link";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

const linkBaseClasses =
  "group flex items-center gap-4 rounded-xl border p-4 transition-all hover:-translate-y-0.5 hover:shadow-md";

export function QuickActions() {
  return (
    <div className="flex h-full flex-col gap-4">
      <div className="mb-1">
        <h2 className="text-sm font-semibold text-foreground">Quick Actions</h2>
        <p className="text-xs text-muted">Jump into your most-used tools</p>
      </div>

      <Link
        href={ROUTES.CREATE_PLAN}
        className={cn(
          linkBaseClasses,
          "flex-1 border-blue-200/80 bg-card hover:border-blue-300 dark:border-blue-900 dark:hover:border-blue-700"
        )}
      >
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/25">
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 4v16m8-8H4"
            />
          </svg>
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-semibold text-foreground">Create Study Plan</p>
          <p className="text-sm text-muted">
            Build a personalized plan with AI
          </p>
        </div>
        <svg
          className="ml-auto h-5 w-5 shrink-0 text-muted transition-transform group-hover:translate-x-1"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5l7 7-7 7"
          />
        </svg>
      </Link>

      <Link
        href={ROUTES.AI_ASSISTANT}
        className={cn(
          linkBaseClasses,
          "flex-1 border-purple-200/80 bg-card hover:border-purple-300 dark:border-purple-900 dark:hover:border-purple-700"
        )}
      >
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-600/25">
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
            />
          </svg>
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-semibold text-foreground">AI Assistant</p>
          <p className="text-sm text-muted">Get help with study questions</p>
        </div>
        <svg
          className="ml-auto h-5 w-5 shrink-0 text-muted transition-transform group-hover:translate-x-1"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5l7 7-7 7"
          />
        </svg>
      </Link>
    </div>
  );
}
