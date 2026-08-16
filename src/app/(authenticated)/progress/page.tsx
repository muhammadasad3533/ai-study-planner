const subjects = [
  {
    name: "Data Structures",
    progress: 82,
    hours: 12.5,
    target: 15,
    color: "bg-indigo-500",
  },
  {
    name: "Artificial Intelligence",
    progress: 68,
    hours: 9,
    target: 14,
    color: "bg-purple-500",
  },
  {
    name: "Web Development",
    progress: 75,
    hours: 10,
    target: 13,
    color: "bg-blue-500",
  },
  {
    name: "Mathematics",
    progress: 55,
    hours: 7,
    target: 10,
    color: "bg-emerald-500",
  },
];

const weeklyHours = [
  { day: "Mon", hours: 5.5 },
  { day: "Tue", hours: 6 },
  { day: "Wed", hours: 4.5 },
  { day: "Thu", hours: 7 },
  { day: "Fri", hours: 5 },
  { day: "Sat", hours: 6 },
  { day: "Sun", hours: 4.5 },
];

export default function ProgressPage() {
  const maxHours = Math.max(
    ...weeklyHours.map((day) => day.hours)
  );

  return (
    <div className="min-h-screen space-y-6 bg-slate-950 p-1 text-white">

      {/* Header */}
      <div>
        <p className="text-sm font-semibold text-indigo-400">
          Your Performance
        </p>

        <h1 className="mt-1 text-3xl font-bold tracking-tight text-white">
          Progress
        </h1>

        <p className="mt-2 text-sm leading-6 text-slate-400">
          Track your study habits, subject performance, and learning
          progress.
        </p>
      </div>

      {/* Main Stats */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <ProgressStat
          title="Overall Progress"
          value="74%"
          change="+8%"
          description="Compared with last week"
          icon="↗"
        />

        <ProgressStat
          title="Study Hours"
          value="38.5"
          change="+5.5h"
          description="This week"
          icon="◷"
        />

        <ProgressStat
          title="Tasks Completed"
          value="24"
          change="+6"
          description="This week"
          icon="✓"
        />

        <ProgressStat
          title="Study Streak"
          value="7 days"
          change="Best: 12"
          description="Keep it going!"
          icon="★"
        />
      </section>

      {/* Charts */}
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">

        {/* Weekly Activity */}
        <div className="rounded-2xl border border-slate-700 bg-slate-800 p-5 shadow-lg xl:col-span-2">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-bold text-white">
                Weekly Study Activity
              </h2>

              <p className="mt-1 text-sm text-slate-400">
                Hours studied each day
              </p>
            </div>

            <span className="rounded-full bg-indigo-950 px-3 py-1 text-xs font-semibold text-indigo-400">
              38.5 hours
            </span>
          </div>

          <div className="mt-8 flex h-64 items-end justify-between gap-2 sm:gap-4">
            {weeklyHours.map((day) => {
              const height = `${(day.hours / maxHours) * 100}%`;

              return (
                <div
                  key={day.day}
                  className="flex h-full flex-1 flex-col items-center justify-end gap-3"
                >
                  <span className="text-xs font-semibold text-slate-400">
                    {day.hours}h
                  </span>

                  <div className="flex h-44 w-full items-end rounded-t-xl bg-slate-700">
                    <div
                      className="w-full rounded-t-xl bg-indigo-500 transition hover:bg-indigo-400"
                      style={{ height }}
                    />
                  </div>

                  <span className="text-xs font-medium text-slate-400">
                    {day.day}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Completion */}
        <div className="rounded-2xl border border-slate-700 bg-slate-800 p-5 shadow-lg">
          <h2 className="font-bold text-white">
            Completion Rate
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            Your overall task completion
          </p>

          <div className="mt-8 flex justify-center">
            <div className="flex h-44 w-44 items-center justify-center rounded-full border-18 border-indigo-950">
              <div className="text-center">
                <p className="text-4xl font-bold text-white">
                  82%
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  Completed
                </p>
              </div>
            </div>
          </div>

          <div className="mt-7 space-y-3">
            <Legend
              label="Completed"
              value="82%"
              color="bg-indigo-500"
            />

            <Legend
              label="Remaining"
              value="18%"
              color="bg-slate-600"
            />
          </div>
        </div>
      </section>

      {/* Subject Progress */}
      <section className="rounded-2xl border border-slate-700 bg-slate-800 p-5 shadow-lg">
        <div>
          <h2 className="font-bold text-white">
            Subject Performance
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            Compare your progress across different subjects.
          </p>
        </div>

        <div className="mt-6 space-y-5">
          {subjects.map((subject) => (
            <div key={subject.name}>
              <div className="mb-2 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-100">
                    {subject.name}
                  </p>

                  <p className="text-xs text-slate-500">
                    {subject.hours} / {subject.target} hours
                  </p>
                </div>

                <span className="text-sm font-bold text-slate-200">
                  {subject.progress}%
                </span>
              </div>

              <div className="h-3 overflow-hidden rounded-full bg-slate-700">
                <div
                  className={`h-full rounded-full ${subject.color}`}
                  style={{ width: `${subject.progress}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Achievements */}
      <section>
        <div>
          <h2 className="font-bold text-white">
            Achievements
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            Milestones you&apos;ve unlocked through consistent study.
          </p>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Achievement
            icon="🔥"
            title="7 Day Streak"
            description="Studied for 7 consecutive days"
          />

          <Achievement
            icon="🎯"
            title="Goal Setter"
            description="Completed your weekly study goal"
          />

          <Achievement
            icon="📚"
            title="Bookworm"
            description="Studied more than 30 hours"
          />

          <Achievement
            icon="⚡"
            title="Fast Learner"
            description="Completed 10 tasks in one week"
          />
        </div>
      </section>

      {/* AI Recommendation */}
      <section className="rounded-2xl bg-slate-900 p-6 text-white shadow-lg">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-500 text-xl">
              ✦
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-indigo-300">
                AI Recommendation
              </p>

              <h2 className="mt-1 font-bold text-white">
                Give Mathematics a little more attention
              </h2>

              <p className="mt-1 max-w-2xl text-sm leading-6 text-slate-300">
                Your Mathematics progress is currently your lowest.
                Consider adding two extra practice sessions this week.
              </p>
            </div>
          </div>

          <a
            href="/create-plan"
            className="shrink-0 rounded-xl bg-indigo-500 px-5 py-3 text-center text-sm font-semibold text-white hover:bg-indigo-600"
          >
            Adjust Plan
          </a>
        </div>
      </section>
    </div>
  );
}

function ProgressStat({
  title,
  value,
  change,
  description,
  icon,
}: {
  title: string;
  value: string;
  change: string;
  description: string;
  icon: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-700 bg-slate-800 p-5 shadow-lg">
      <div className="flex items-center justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-950 text-indigo-400">
          {icon}
        </div>

        <span className="text-xs font-semibold text-emerald-400">
          {change}
        </span>
      </div>

      <p className="mt-5 text-sm text-slate-400">
        {title}
      </p>

      <p className="mt-1 text-2xl font-bold text-white">
        {value}
      </p>

      <p className="mt-1 text-xs text-slate-500">
        {description}
      </p>
    </div>
  );
}

function Legend({
  label,
  value,
  color,
}: {
  label: string;
  value: string;
  color: string;
}) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <span
          className={`h-2.5 w-2.5 rounded-full ${color}`}
        />

        <span className="text-xs text-slate-400">
          {label}
        </span>
      </div>

      <span className="text-xs font-semibold text-slate-200">
        {value}
      </span>
    </div>
  );
}

function Achievement({
  icon,
  title,
  description,
}: {
  icon: string;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-700 bg-slate-800 p-5 shadow-lg transition hover:border-slate-600">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-950 text-xl">
        {icon}
      </div>

      <h3 className="mt-4 text-sm font-bold text-white">
        {title}
      </h3>

      <p className="mt-1 text-xs leading-5 text-slate-400">
        {description}
      </p>
    </div>
  );
}