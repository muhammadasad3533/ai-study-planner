/**
 * WelcomeSection - Dashboard hero with greeting and today's date
 * Server Component
 */

interface WelcomeSectionProps {
  userName: string;
  formattedDate: string;
  dayOfWeek: string;
}

export function WelcomeSection({
  userName,
  formattedDate,
  dayOfWeek,
}: WelcomeSectionProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-gray-200 dark:border-zinc-800 bg-gradient-to-br from-blue-600 via-blue-700 to-purple-700 p-6 sm:p-8">
      <div className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
      <div className="pointer-events-none absolute -bottom-12 -left-8 h-48 w-48 rounded-full bg-purple-400/20 blur-3xl" />
      <div className="relative">
        <p className="text-sm font-medium text-blue-100">{dayOfWeek}</p>
        <h1 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
          Welcome back, {userName}
        </h1>
        <p className="mt-2 text-blue-100/90">{formattedDate}</p>
        <p className="mt-4 max-w-xl text-sm text-blue-50/80">
          You&apos;re on track today. Keep the momentum going with your scheduled
          sessions and pending tasks.
        </p>
      </div>
    </div>
  );
}
