const days = [
  { day: "Mon", date: "17" },
  { day: "Tue", date: "18" },
  { day: "Wed", date: "19" },
  { day: "Thu", date: "20" },
  { day: "Fri", date: "21" },
  { day: "Sat", date: "22" },
  { day: "Sun", date: "23" },
];

const events = [
  {
    day: 0,
    start: "09:00",
    end: "10:00",
    title: "Data Structures",
    topic: "Trees & Graphs",
    color: "bg-indigo-950 text-indigo-300 border-indigo-800",
  },
  {
    day: 0,
    start: "14:00",
    end: "15:30",
    title: "Artificial Intelligence",
    topic: "ML Fundamentals",
    color: "bg-purple-950 text-purple-300 border-purple-800",
  },
  {
    day: 1,
    start: "10:00",
    end: "11:30",
    title: "Web Development",
    topic: "Next.js & React",
    color: "bg-blue-950 text-blue-300 border-blue-800",
  },
  {
    day: 2,
    start: "09:00",
    end: "10:00",
    title: "Data Structures",
    topic: "Graph Algorithms",
    color: "bg-indigo-950 text-indigo-300 border-indigo-800",
  },
  {
    day: 3,
    start: "15:00",
    end: "16:00",
    title: "Mathematics",
    topic: "Probability",
    color: "bg-emerald-950 text-emerald-300 border-emerald-800",
  },
  {
    day: 4,
    start: "11:00",
    end: "12:30",
    title: "AI Revision",
    topic: "Neural Networks",
    color: "bg-purple-950 text-purple-300 border-purple-800",
  },
];

const deadlines = [
  {
    title: "React Assignment",
    date: "Aug 17",
    subject: "Web Development",
  },
  {
    title: "Graph Algorithms Quiz",
    date: "Aug 19",
    subject: "Data Structures",
  },
  {
    title: "AI Final Exam",
    date: "Sep 12",
    subject: "Artificial Intelligence",
  },
];

export default function CalendarPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-indigo-400">
            Plan Your Time
          </p>

          <h1 className="mt-1 text-3xl font-bold tracking-tight text-white">
            Calendar
          </h1>

          <p className="mt-2 text-sm leading-6 text-slate-400">
            View your study sessions, assignments, and upcoming deadlines.
          </p>
        </div>

        <button
          type="button"
          className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500"
        >
          + Add Session
        </button>
      </div>

      {/* Calendar Controls */}
      <section className="rounded-2xl border border-slate-700 bg-slate-900 p-4 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="rounded-lg border border-slate-700 px-3 py-2 text-slate-300 transition hover:bg-slate-800"
            >
              ←
            </button>

            <button
              type="button"
              className="rounded-lg border border-slate-700 px-3 py-2 text-slate-300 transition hover:bg-slate-800"
            >
              →
            </button>

            <button
              type="button"
              className="ml-2 rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-slate-800"
            >
              Today
            </button>
          </div>

          <h2 className="text-lg font-bold text-white">
            August 17 - 23, 2026
          </h2>

          <div className="flex rounded-xl border border-slate-700 p-1">
            <button
              type="button"
              className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white"
            >
              Week
            </button>

            <button
              type="button"
              className="rounded-lg px-3 py-1.5 text-xs font-medium text-slate-400 transition hover:bg-slate-800 hover:text-slate-200"
            >
              Month
            </button>
          </div>
        </div>
      </section>

      {/* Calendar */}
      <section className="overflow-x-auto rounded-2xl border border-slate-700 bg-slate-900 shadow-sm">
        <div className="min-w-225">
          {/* Days */}
          <div className="grid grid-cols-7 border-b border-slate-700">
            {days.map((day, index) => (
              <div
                key={day.day}
                className={`border-r border-slate-700 p-4 text-center last:border-r-0 ${
                  index === 0 ? "bg-indigo-950/40" : ""
                }`}
              >
                <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                  {day.day}
                </p>

                <p
                  className={`mt-1 text-xl font-bold ${
                    index === 0
                      ? "text-indigo-400"
                      : "text-slate-200"
                  }`}
                >
                  {day.date}
                </p>
              </div>
            ))}
          </div>

          {/* Events */}
          <div className="grid min-h-110 grid-cols-7">
            {days.map((day, dayIndex) => {
              const dayEvents = events.filter(
                (event) => event.day === dayIndex
              );

              return (
                <div
                  key={day.day}
                  className={`border-r border-slate-700 p-2 last:border-r-0 ${
                    dayIndex === 0 ? "bg-indigo-950/20" : ""
                  }`}
                >
                  <div className="space-y-2">
                    {dayEvents.map((event) => (
                      <div
                        key={`${event.day}-${event.start}-${event.title}`}
                        className={`rounded-xl border p-3 ${event.color}`}
                      >
                        <p className="text-[10px] font-semibold">
                          {event.start} - {event.end}
                        </p>

                        <p className="mt-2 text-xs font-bold">
                          {event.title}
                        </p>

                        <p className="mt-1 text-[10px] opacity-75">
                          {event.topic}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom Section */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Today's Schedule */}
        <div className="rounded-2xl border border-slate-700 bg-slate-900 p-5 shadow-sm">
          <h2 className="font-bold text-white">
            Today&apos;s Schedule
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            Monday, August 17
          </p>

          <div className="mt-5 space-y-3">
            <ScheduleItem
              time="09:00 AM"
              title="Data Structures"
              subtitle="Trees & Graphs"
            />

            <ScheduleItem
              time="02:00 PM"
              title="Artificial Intelligence"
              subtitle="Machine Learning Basics"
            />

            <div className="rounded-xl border border-dashed border-slate-700 p-4 text-center">
              <p className="text-xs text-slate-500">
                No more sessions today
              </p>
            </div>
          </div>
        </div>

        {/* Upcoming Deadlines */}
        <div className="rounded-2xl border border-slate-700 bg-slate-900 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-bold text-white">
                Upcoming Deadlines
              </h2>

              <p className="mt-1 text-sm text-slate-400">
                Important dates to remember
              </p>
            </div>

            <span className="rounded-full bg-amber-950 px-3 py-1 text-xs font-semibold text-amber-400">
              {deadlines.length} upcoming
            </span>
          </div>

          <div className="mt-5 space-y-3">
            {deadlines.map((deadline) => (
              <div
                key={deadline.title}
                className="flex items-center gap-4 rounded-xl bg-slate-800 p-4 transition hover:bg-slate-750"
              >
                <div className="flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-xl border border-slate-700 bg-slate-900">
                  <span className="text-[9px] font-semibold uppercase text-slate-500">
                    Aug
                  </span>

                  <span className="text-sm font-bold text-slate-200">
                    {deadline.date.split(" ")[1] || "12"}
                  </span>
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-semibold text-white">
                    {deadline.title}
                  </h3>

                  <p className="mt-1 text-xs text-slate-400">
                    {deadline.subject}
                  </p>
                </div>

                <span className="text-xs font-medium text-slate-400">
                  {deadline.date}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function ScheduleItem({
  time,
  title,
  subtitle,
}: {
  time: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="flex items-center gap-4 rounded-xl bg-slate-800 p-4">
      <div className="w-20 shrink-0">
        <p className="text-xs font-semibold text-indigo-400">
          {time}
        </p>
      </div>

      <div className="h-9 w-1 rounded-full bg-indigo-500" />

      <div>
        <p className="text-sm font-semibold text-white">
          {title}
        </p>

        <p className="mt-1 text-xs text-slate-400">
          {subtitle}
        </p>
      </div>
    </div>
  );
}