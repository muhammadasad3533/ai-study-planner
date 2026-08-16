const weeklyPlan = [
  {
    day: "Monday",
    date: "Aug 17",
    sessions: [
      {
        subject: "Data Structures",
        topic: "Trees & Graphs",
        time: "09:00 AM",
        duration: "60 min",
        color: "bg-indigo-500",
      },
      {
        subject: "Artificial Intelligence",
        topic: "Machine Learning Basics",
        time: "02:00 PM",
        duration: "90 min",
        color: "bg-purple-500",
      },
    ],
  },
  {
    day: "Tuesday",
    date: "Aug 18",
    sessions: [
      {
        subject: "Web Development",
        topic: "Next.js & React",
        time: "10:00 AM",
        duration: "90 min",
        color: "bg-blue-500",
      },
      {
        subject: "Mathematics",
        topic: "Probability",
        time: "04:00 PM",
        duration: "60 min",
        color: "bg-emerald-500",
      },
    ],
  },
  {
    day: "Wednesday",
    date: "Aug 19",
    sessions: [
      {
        subject: "Data Structures",
        topic: "Graph Algorithms",
        time: "09:00 AM",
        duration: "60 min",
        color: "bg-indigo-500",
      },
    ],
  },
];

const subjects = [
  {
    name: "Data Structures",
    progress: 82,
    hours: "12.5 hrs",
    color: "bg-indigo-500",
  },
  {
    name: "Artificial Intelligence",
    progress: 68,
    hours: "9 hrs",
    color: "bg-purple-500",
  },
  {
    name: "Web Development",
    progress: 75,
    hours: "10 hrs",
    color: "bg-blue-500",
  },
  {
    name: "Mathematics",
    progress: 55,
    hours: "7 hrs",
    color: "bg-emerald-500",
  },
];

export default function StudyPlanPage() {
  return (
    <div className="min-h-screen space-y-6 bg-slate-950 p-4 text-white sm:p-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-indigo-400">
            Your Learning Journey
          </p>

          <h1 className="mt-1 text-3xl font-bold tracking-tight text-white">
            Study Plan
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
            Your personalized weekly study schedule designed to help you stay
            consistent and reach your academic goals.
          </p>
        </div>

        <a
          href="/create-plan"
          className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500"
        >
          + Create New Plan
        </a>
      </div>

      {/* Plan Overview */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <OverviewCard
          title="Plan Progress"
          value="74%"
          description="Overall completion"
          icon="↗"
        />

        <OverviewCard
          title="Study Hours"
          value="38.5"
          description="Hours this week"
          icon="◷"
        />

        <OverviewCard
          title="Study Sessions"
          value="18"
          description="Planned sessions"
          icon="▣"
        />

        <OverviewCard
          title="Study Streak"
          value="7 days"
          description="Keep going!"
          icon="★"
        />
      </section>

      {/* Main Content */}
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Weekly Schedule */}
        <div className="rounded-2xl border border-slate-700 bg-slate-900 p-5 shadow-lg xl:col-span-2">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-bold text-white">
                Weekly Schedule
              </h2>

              <p className="mt-1 text-sm text-slate-400">
                August 17 - August 23, 2026
              </p>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-slate-300 transition hover:bg-slate-700"
              >
                ←
              </button>

              <button
                type="button"
                className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-slate-300 transition hover:bg-slate-700"
              >
                →
              </button>
            </div>
          </div>

          <div className="mt-6 space-y-5">
            {weeklyPlan.map((day) => (
              <div key={day.day}>
                <div className="mb-3 flex items-center gap-3">
                  <div className="min-w-20">
                    <p className="text-sm font-bold text-white">{day.day}</p>

                    <p className="text-xs text-slate-500">{day.date}</p>
                  </div>

                  <div className="h-px flex-1 bg-slate-700" />
                </div>

                <div className="space-y-2">
                  {day.sessions.map((session) => (
                    <div
                      key={`${day.day}-${session.subject}-${session.time}`}
                      className="flex flex-col gap-3 rounded-xl border border-slate-700 bg-slate-800 p-4 transition hover:bg-slate-750 sm:flex-row sm:items-center"
                    >
                      <div
                        className={`h-10 w-1 shrink-0 rounded-full ${session.color}`}
                      />

                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-sm font-semibold text-white">
                            {session.subject}
                          </h3>

                          <span className="rounded-full bg-slate-700 px-2 py-1 text-[10px] font-medium text-slate-300">
                            {session.duration}
                          </span>
                        </div>

                        <p className="mt-1 text-xs text-slate-400">
                          {session.topic}
                        </p>
                      </div>

                      <div className="text-left sm:text-right">
                        <p className="text-sm font-semibold text-slate-200">
                          {session.time}
                        </p>

                        <p className="mt-1 text-xs text-emerald-400">
                          Scheduled
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Plan Summary */}
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-700 bg-slate-900 p-5 shadow-lg">
            <h2 className="text-lg font-bold text-white">Plan Summary</h2>

            <p className="mt-1 text-sm text-slate-400">
              Your current learning targets
            </p>

            <div className="mt-6 flex items-center justify-center">
              <div className="flex h-40 w-40 items-center justify-center rounded-full border-14 border-indigo-500/20">
                <div className="text-center">
                  <p className="text-3xl font-bold text-white">74%</p>

                  <p className="text-xs text-slate-400">Completed</p>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-xl bg-indigo-500/10 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-indigo-400">
                Weekly Goal
              </p>

              <p className="mt-1 text-lg font-bold text-white">40 hours</p>

              <p className="mt-1 text-xs text-slate-400">
                You have completed 38.5 hours this week.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-700 bg-slate-800 p-5 text-white shadow-lg">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500 text-lg">
              
            </div>

            <h2 className="mt-4 font-bold text-white">Need a better plan?</h2>

            <p className="mt-2 text-sm leading-6 text-slate-300">
              Create a personalized study plan based on your subjects,
              available time, and upcoming exams.
            </p>

            <a
              href="/create-plan"
              className="mt-4 inline-flex w-full items-center justify-center rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500"
            >
              Create New Plan
            </a>
          </div>
        </div>
      </section>

      {/* Subject Progress */}
      <section className="rounded-2xl border border-slate-700 bg-slate-900 p-5 shadow-lg">
        <div>
          <h2 className="text-lg font-bold text-white">Subject Progress</h2>

          <p className="mt-1 text-sm text-slate-400">
            Track how you are progressing in each subject.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {subjects.map((subject) => (
            <div
              key={subject.name}
              className="rounded-xl border border-slate-700 bg-slate-800 p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    {subject.name}
                  </h3>

                  <p className="mt-1 text-xs text-slate-400">
                    {subject.hours} studied
                  </p>
                </div>

                <span className="text-sm font-bold text-slate-200">
                  {subject.progress}%
                </span>
              </div>

              <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-700">
                <div
                  className={`h-full rounded-full ${subject.color}`}
                  style={{ width: `${subject.progress}%` }}
                />
              </div>

              <p className="mt-2 text-xs text-slate-400">
                {subject.progress >= 75
                  ? "Great progress"
                  : "Needs more attention"}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Upcoming Exam */}
      <section className="rounded-2xl border border-amber-900/50 bg-amber-950/30 p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-xl">
              📅
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-amber-400">
                Upcoming Exam
              </p>

              <h2 className="mt-1 font-bold text-white">
                Artificial Intelligence Final Exam
              </h2>

              <p className="mt-1 text-sm text-slate-400">
                September 12, 2026 · 27 days remaining
              </p>
            </div>
          </div>

          <a
            href="/calendar"
            className="rounded-xl border border-amber-800 bg-amber-500/10 px-4 py-2.5 text-center text-sm font-semibold text-amber-400 transition hover:bg-amber-500/20"
          >
            View Calendar
          </a>
        </div>
      </section>
    </div>
  );
}

function OverviewCard({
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
    <div className="rounded-2xl border border-slate-700 bg-slate-900 p-5 shadow-lg">
      <div className="flex items-center justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
          {icon}
        </div>

        <span className="text-xs font-medium text-emerald-400">
          On track
        </span>
      </div>

      <p className="mt-5 text-sm text-slate-400">{title}</p>

      <p className="mt-1 text-2xl font-bold text-white">{value}</p>

      <p className="mt-1 text-xs text-slate-500">{description}</p>
    </div>
  );
}