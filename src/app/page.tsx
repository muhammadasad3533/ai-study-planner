/**
 * Home / Landing Page
 * Server Component
 */

import Link from "next/link";
import { Button } from "@/components/ui";
import { ROUTES } from "@/lib/constants";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-zinc-900 dark:to-zinc-800 px-4">
      <div className="text-center max-w-2xl mx-auto">
        {/* Logo */}
        <div className="mb-8 flex justify-center">
          <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center shadow-lg">
            <span className="text-white font-bold text-4xl">AI</span>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
          AI Study Planner
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 mb-8">
          Your intelligent study companion. Plan, organize, and optimize your learning journey with AI-powered insights.
        </p>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
          {[
            {
              icon: "📚",
              title: "Study Plans",
              description: "Create personalized study plans",
            },
            {
              icon: "✓",
              title: "Task Management",
              description: "Track and manage your tasks",
            },
            {
              icon: "📊",
              title: "Progress Tracking",
              description: "Monitor your learning progress",
            },
            {
              icon: "🤖",
              title: "AI Assistant",
              description: "Get intelligent study suggestions",
            },
          ].map((feature, index) => (
            <div
              key={index}
              className="p-4 rounded-lg bg-white dark:bg-zinc-800 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="text-3xl mb-2">{feature.icon}</div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                {feature.title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <Link href={ROUTES.DASHBOARD}>
          <Button variant="primary" size="lg">
            Get Started
          </Button>
        </Link>
      </div>
    </div>
  );
}
