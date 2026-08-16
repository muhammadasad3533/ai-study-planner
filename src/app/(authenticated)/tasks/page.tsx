const tasks = [
  {
    title: "Complete React assignment",
    subject: "Web Development",
    due: "Today",
    priority: "High",
    status: "In Progress",
    type: "Assignment",
  },
  {
    title: "Review BFS and DFS algorithms",
    subject: "Data Structures",
    due: "Tomorrow",
    priority: "High",
    status: "Pending",
    type: "Study",
  },
  {
    title: "Read machine learning fundamentals",
    subject: "Artificial Intelligence",
    due: "Aug 18",
    priority: "Medium",
    status: "Pending",
    type: "Reading",
  },
  {
    title: "Complete probability exercises",
    subject: "Mathematics",
    due: "Aug 19",
    priority: "Medium",
    status: "Pending",
    type: "Practice",
  },
  {
    title: "Review neural networks notes",
    subject: "Artificial Intelligence",
    due: "Aug 20",
    priority: "Low",
    status: "Completed",
    type: "Review",
  },
  {
    title: "Build responsive navigation",
    subject: "Web Development",
    due: "Aug 21",
    priority: "Medium",
    status: "Pending",
    type: "Project",
  },
];

export default function TasksPage() {
  const completed = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const inProgress = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const pending = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-indigo-400">
            Stay Organized
          </p>

          <h1 className="mt-1 text-3xl font-bold tracking-tight text-white">
            Tasks
          </h1>

          <p className="mt-2 text-sm leading-6 text-slate-400">
            Manage assignments, study tasks, and deadlines in one place.
          </p>
        </div>

        <button
          type="button"
          className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500"
        >
          + Add Task
        </button>
      </div>

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <TaskStat
          title="Pending"
          value={String(pending)}
          description="Tasks remaining"
          icon="○"
        />

        <TaskStat
          title="In Progress"
          value={String(inProgress)}
          description="Currently working"
          icon="◐"
        />

        <TaskStat
          title="Completed"
          value={String(completed)}
          description="Finished tasks"
          icon="✓"
        />
      </section>

      {/* Filters */}
      <section className="rounded-2xl border border-slate-700 bg-slate-900 p-4 shadow-sm">
        <div className="flex flex-col gap-3 md:flex-row">
          <div className="relative flex-1">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
              ⌕
            </span>

            <input
              type="text"
              placeholder="Search tasks..."
              className="w-full rounded-xl border border-slate-700 bg-slate-800 py-3 pl-11 pr-4 text-sm text-white outline-none placeholder:text-slate-500 focus:border-indigo-400 focus:bg-slate-800"
            />
          </div>

          <select className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-sm text-slate-200 outline-none focus:border-indigo-400">
            <option>All Subjects</option>
            <option>Data Structures</option>
            <option>Artificial Intelligence</option>
            <option>Web Development</option>
            <option>Mathematics</option>
          </select>

          <select className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-sm text-slate-200 outline-none focus:border-indigo-400">
            <option>All Status</option>
            <option>Pending</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>
        </div>
      </section>

      {/* Tasks List */}
      <section className="rounded-2xl border border-slate-700 bg-slate-900 shadow-sm">
        <div className="border-b border-slate-700 p-5">
          <h2 className="font-bold text-white">
            Your Tasks
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            {tasks.length} tasks in your current study plan
          </p>
        </div>

        <div className="divide-y divide-slate-700">
          {tasks.map((task) => (
            <div
              key={task.title}
              className="p-5 transition hover:bg-slate-800/70"
            >
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-start gap-4">
                  {/* Checkbox */}
                  <button
                    type="button"
                    aria-label={`Mark ${task.title} complete`}
                    className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 ${
                      task.status === "Completed"
                        ? "border-emerald-500 bg-emerald-500 text-xs text-white"
                        : "border-slate-600 hover:border-indigo-400"
                    }`}
                  >
                    {task.status === "Completed" ? "✓" : ""}
                  </button>

                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3
                        className={`font-semibold ${
                          task.status === "Completed"
                            ? "text-slate-500 line-through"
                            : "text-white"
                        }`}
                      >
                        {task.title}
                      </h3>

                      <span className="rounded-full bg-slate-800 px-2 py-1 text-[10px] font-medium text-slate-400">
                        {task.type}
                      </span>
                    </div>

                    <p className="mt-1 text-sm text-slate-400">
                      {task.subject}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 pl-9 lg:pl-0">
                  <PriorityBadge priority={task.priority} />

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      task.status === "Completed"
                        ? "bg-emerald-950 text-emerald-400"
                        : task.status === "In Progress"
                          ? "bg-amber-950 text-amber-400"
                          : "bg-slate-800 text-slate-400"
                    }`}
                  >
                    {task.status}
                  </span>

                  <span className="text-xs font-medium text-slate-500">
                    Due {task.due}
                  </span>

                  <button
                    type="button"
                    className="rounded-lg px-2 py-1 text-lg text-slate-500 transition hover:bg-slate-800 hover:text-slate-300"
                    aria-label={`More options for ${task.title}`}
                  >
                    ⋮
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Productivity Tip */}
      <section className="rounded-2xl border border-indigo-900/50 bg-indigo-950/50 p-5 sm:p-6">
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-900 text-indigo-400">
            ✦
          </div>

          <div>
            <h2 className="font-bold text-white">
              Productivity Tip
            </h2>

            <p className="mt-1 text-sm leading-6 text-slate-400">
              Break large assignments into smaller tasks. Completing
              smaller milestones makes it easier to stay motivated and
              track your progress.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

function TaskStat({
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
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-950 text-indigo-400">
        {icon}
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

function PriorityBadge({
  priority,
}: {
  priority: string;
}) {
  const styles = {
    High: "bg-red-950 text-red-400",
    Medium: "bg-amber-950 text-amber-400",
    Low: "bg-emerald-950 text-emerald-400",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-medium ${
        styles[priority as keyof typeof styles]
      }`}
    >
      {priority}
    </span>
  );
}