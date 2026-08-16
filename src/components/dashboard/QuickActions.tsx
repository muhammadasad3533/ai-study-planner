/**
 * QuickActions - Create plan and AI assistant shortcuts
 * Server Component
 */

import Link from "next/link";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

const linkBaseClasses =
  "group flex items-center gap-4 rounded-xl border p-4 transition-all hover:shadow-md";

export function QuickActions() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <Link
        href={ROUTES.CREATE_PLAN}
        className={cn(
          linkBaseClasses,
          "border-blue-200 bg-blue-50 hover:border-blue-300 dark:border-blue-900 dark:bg-blue-950/50 dark:hover:border-blue-800"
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
        <div>
          <p className="font-semibold text-foreground">Create Study Plan</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Build a personalized plan with AI
          </p>
        </div>
        <svg
          className="ml-auto h-5 w-5 text-gray-400 transition-transform group-hover:translate-x-1"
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
          "border-purple-200 bg-purple-50 hover:border-purple-300 dark:border-purple-900 dark:bg-purple-950/50 dark:hover:border-purple-800"
        )}
      >
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-600/25">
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
        <div>
          <p className="font-semibold text-foreground">AI Assistant</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Get help with study questions
          </p>
        </div>
        <svg
          className="ml-auto h-5 w-5 text-gray-400 transition-transform group-hover:translate-x-1"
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
