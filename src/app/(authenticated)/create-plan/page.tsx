export default function CreatePlanPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Header */}
      <div>
        <p className="text-sm font-semibold text-indigo-400">
          Personalized Learning
        </p>

        <h1 className="mt-1 text-3xl font-bold tracking-tight text-white">
          Create Study Plan
        </h1>

        <p className="mt-2 text-sm leading-6 text-slate-400">
          Tell us about your goals and schedule. We&apos;ll use this
          information to create a personalized study plan.
        </p>
      </div>

      {/* Form */}
      <div className="rounded-2xl border border-slate-700 bg-slate-900 p-5 shadow-sm sm:p-8">
        <div className="space-y-8">
          {/* Goal */}
          <section>
            <h2 className="text-lg font-bold text-white">
              1. Your Study Goal
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              What do you want to achieve?
            </p>

            <textarea
              placeholder="Example: I want to prepare for my Artificial Intelligence final exam..."
              rows={4}
              className="mt-4 w-full resize-none rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-indigo-400 focus:bg-slate-800 focus:ring-2 focus:ring-indigo-500/20"
            />
          </section>

          <div className="border-t border-slate-700" />

          {/* Subjects */}
          <section>
            <h2 className="text-lg font-bold text-white">
              2. Select Subjects
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              Choose the subjects you want to include.
            </p>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                "Data Structures",
                "Artificial Intelligence",
                "Web Development",
                "Mathematics",
              ].map((subject, index) => (
                <label
                  key={subject}
                  className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-700 bg-slate-800 p-4 transition hover:border-indigo-400 hover:bg-slate-750"
                >
                  <input
                    type="checkbox"
                    defaultChecked={index < 2}
                    className="h-4 w-4 accent-indigo-500"
                  />

                  <span className="text-sm font-medium text-slate-200">
                    {subject}
                  </span>
                </label>
              ))}
            </div>
          </section>

          <div className="border-t border-slate-700" />

          {/* Exam */}
          <section>
            <h2 className="text-lg font-bold text-white">
              3. Exam & Deadline
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              Add your most important upcoming deadline.
            </p>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-200">
                  Exam / Deadline
                </label>

                <input
                  type="text"
                  placeholder="AI Final Exam"
                  className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-indigo-400 focus:bg-slate-800"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-200">
                  Date
                </label>

                <input
                  type="date"
                  className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-sm text-white outline-none focus:border-indigo-400 focus:bg-slate-800"
                />
              </div>
            </div>
          </section>

          <div className="border-t border-slate-700" />

          {/* Availability */}
          <section>
            <h2 className="text-lg font-bold text-white">
              4. Study Availability
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              Tell us how much time you can study each day.
            </p>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-200">
                  Hours per day
                </label>

                <select className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-sm text-white outline-none focus:border-indigo-400 focus:bg-slate-800">
                  <option>1 hour</option>
                  <option>2 hours</option>
                  <option>3 hours</option>
                  <option>4 hours</option>
                  <option>5+ hours</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-200">
                  Preferred study time
                </label>

                <select className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-sm text-white outline-none focus:border-indigo-400 focus:bg-slate-800">
                  <option>Morning</option>
                  <option>Afternoon</option>
                  <option>Evening</option>
                  <option>Night</option>
                </select>
              </div>
            </div>
          </section>

          <div className="border-t border-slate-700" />

          {/* Difficulty */}
          <section>
            <h2 className="text-lg font-bold text-white">
              5. Difficulty Preference
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              How intensive should your study plan be?
            </p>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                {
                  name: "Balanced",
                  description: "Steady progress",
                },
                {
                  name: "Intensive",
                  description: "Faster progress",
                },
                {
                  name: "Relaxed",
                  description: "Lower daily workload",
                },
              ].map((option, index) => (
                <label
                  key={option.name}
                  className="cursor-pointer rounded-xl border border-slate-700 bg-slate-800 p-4 transition hover:border-indigo-400 hover:bg-slate-750"
                >
                  <input
                    type="radio"
                    name="difficulty"
                    defaultChecked={index === 0}
                    className="accent-indigo-500"
                  />

                  <span className="ml-2 text-sm font-semibold text-slate-200">
                    {option.name}
                  </span>

                  <p className="mt-2 text-xs text-slate-400">
                    {option.description}
                  </p>
                </label>
              ))}
            </div>
          </section>

          {/* AI Planning */}
          <div className="rounded-2xl border border-indigo-900/50 bg-indigo-950/50 p-5">
            <div className="flex items-start gap-3">
              <div className="text-xl text-indigo-400">✦</div>

              <div>
                <h3 className="text-sm font-bold text-indigo-300">
                  AI-powered planning
                </h3>

                <p className="mt-1 text-xs leading-5 text-indigo-400">
                  Your preferences will be used to generate a personalized
                  study schedule. AI generation will be connected in a later
                  phase.
                </p>
              </div>
            </div>
          </div>

          {/* Submit */}
          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <a
              href="/study-plan"
              className="rounded-xl border border-slate-700 px-5 py-3 text-center text-sm font-semibold text-slate-300 transition hover:bg-slate-800"
            >
              Cancel
            </a>

            <button
              type="button"
              className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500"
            >
              Generate Study Plan ✦
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}