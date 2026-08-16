const subjects = [
  {
    name: "Data Structures",
    code: "CS-301",
    progress: 82,
    hours: "12.5",
    tasks: 8,
    completed: 7,
    color: "bg-indigo-500",
    lightColor: "bg-indigo-950",
    textColor: "text-indigo-400",
    icon: "◇",
  },
  {
    name: "Artificial Intelligence",
    code: "AI-401",
    progress: 68,
    hours: "9.0",
    tasks: 10,
    completed: 6,
    color: "bg-purple-500",
    lightColor: "bg-purple-950",
    textColor: "text-purple-400",
    icon: "✦",
  },
  {
    name: "Web Development",
    code: "WD-302",
    progress: 75,
    hours: "10.0",
    tasks: 7,
    completed: 5,
    color: "bg-blue-500",
    lightColor: "bg-blue-950",
    textColor: "text-blue-400",
    icon: "</>",
  },
  {
    name: "Mathematics",
    code: "MATH-201",
    progress: 55,
    hours: "7.0",
    tasks: 9,
    completed: 5,
    color: "bg-emerald-500",
    lightColor: "bg-emerald-950",
    textColor: "text-emerald-400",
    icon: "∑",
  },
];

export default function SubjectsPage() {
  const totalHours = subjects.reduce(
    (total, subject) => total + Number(subject.hours),
    0
  );

  const totalTasks = subjects.reduce(
    (total, subject) => total + subject.tasks,
    0
  );

  const completedTasks = subjects.reduce(
    (total, subject) => total + subject.completed,
    0
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-indigo-400">
            Your Courses
          </p>

          <h1 className="mt-1 text-3xl font-bold tracking-tight text-white">
            Subjects
          </h1>

          <p className="mt-2 text-sm leading-6 text-slate-400">
            Manage your subjects and track your learning progress.
          </p>
        </div>

        <button
          type="button"
          className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500"
        >
          + Add Subject
        </button>
      </div>

      {/* Overview */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <SummaryCard
          title="Total Subjects"
          value={String(subjects.length)}
          description="Active courses"
          icon="▣"
        />

        <SummaryCard
          title="Study Hours"
          value={`${totalHours.toFixed(1)} hrs`}
          description="This month"
          icon="◷"
        />

        <SummaryCard
          title="Tasks Completed"
          value={`${completedTasks}/${totalTasks}`}
          description="Across all subjects"
          icon="✓"
        />
      </section>

      {/* Subject Cards */}
      <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {subjects.map((subject) => (
          <div
            key={subject.name}
            className="rounded-2xl border border-slate-700 bg-slate-900 p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-600 hover:shadow-md"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${subject.lightColor} text-lg font-bold ${subject.textColor}`}
                >
                  {subject.icon}
                </div>

                <div>
                  <h2 className="font-bold text-white">
                    {subject.name}
                  </h2>

                  <p className="mt-1 text-xs text-slate-400">
                    {subject.code}
                  </p>
                </div>
              </div>

              <button
                type="button"
                className="rounded-lg px-2 py-1 text-lg text-slate-500 transition hover:bg-slate-800 hover:text-slate-300"
                aria-label={`Options for ${subject.name}`}
              >
                ⋮
              </button>
            </div>

            {/* Progress */}
            <div className="mt-6">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm font-medium text-slate-400">
                  Progress
                </span>

                <span className="text-sm font-bold text-white">
                  {subject.progress}%
                </span>
              </div>

              <div className="h-2.5 overflow-hidden rounded-full bg-slate-800">
                <div
                  className={`h-full rounded-full ${subject.color}`}
                  style={{ width: `${subject.progress}%` }}
                />
              </div>
            </div>

            {/* Stats */}
            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-slate-700 bg-slate-800 p-3">
                <p className="text-xs text-slate-400">
                  Study Hours
                </p>

                <p className="mt-1 text-sm font-bold text-white">
                  {subject.hours} hrs
                </p>
              </div>

              <div className="rounded-xl border border-slate-700 bg-slate-800 p-3">
                <p className="text-xs text-slate-400">
                  Tasks
                </p>

                <p className="mt-1 text-sm font-bold text-white">
                  {subject.completed}/{subject.tasks}
                </p>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-5 flex items-center justify-between border-t border-slate-700 pt-4">
              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${subject.lightColor} ${subject.textColor}`}
              >
                {subject.progress >= 75
                  ? "On Track"
                  : "Needs Attention"}
              </span>

              <button
                type="button"
                className="text-sm font-semibold text-indigo-400 transition hover:text-indigo-300"
              >
                View Details →
              </button>
            </div>
          </div>
        ))}
      </section>

      {/* Learning Tip */}
      <section className="rounded-2xl border border-slate-700 bg-slate-900 p-6 text-white">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-xl">
              ✦
            </div>

            <div>
              <h2 className="font-bold">
                Study smarter, not just harder
              </h2>

              <p className="mt-1 max-w-2xl text-sm leading-6 text-slate-400">
                Focus on the subjects that need the most attention while
                maintaining steady progress in your stronger areas.
              </p>
            </div>
          </div>

          <a
            href="/ai-assistant"
            className="shrink-0 rounded-xl bg-white px-5 py-3 text-center text-sm font-semibold text-slate-900 transition hover:bg-slate-200"
          >
            Ask AI for Advice
          </a>
        </div>
      </section>
    </div>
  );
}

function SummaryCard({
  title,
  value,
  description,
  icon,
}: {
  title: string;
  value: string;
  description: string;
  icon: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-700 bg-slate-900 p-5 shadow-sm transition hover:border-slate-600">
      <div className="flex items-center justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-950 text-indigo-400">
          {icon}
        </div>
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