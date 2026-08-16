const settingsSections = [
  {
    title: "Profile",
    description: "Manage your personal information.",
  },
  {
    title: "Study Preferences",
    description: "Customize your study goals and schedule.",
  },
  {
    title: "Notifications",
    description: "Choose when you want to receive reminders.",
  },
];

export default function SettingsPage() {
  return (
    <div className="min-h-screen max-w-4xl space-y-6 bg-slate-950 p-1 text-white">
      {/* Header */}
      <div>
        <p className="text-sm font-semibold text-indigo-400">
          Customize Your Experience
        </p>

        <h1 className="mt-1 text-3xl font-bold tracking-tight text-white">
          Settings
        </h1>

        <p className="mt-2 text-sm leading-6 text-slate-400">
          Manage your account, study preferences, and notifications.
        </p>
      </div>

      {/* Profile */}
      <section className="rounded-2xl border border-slate-700 bg-slate-800 p-5 shadow-lg">
        <h2 className="font-bold text-white">
          Profile Information
        </h2>

        <p className="mt-1 text-sm text-slate-400">
          Update the information used by your study planner.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <InputField
            label="Full Name"
            value="Student"
          />

          <InputField
            label="Email"
            value="student@example.com"
          />

          <InputField
            label="University"
            value="Computer Science"
          />

          <InputField
            label="Semester"
            value="Final Year"
          />
        </div>

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            className="rounded-xl bg-indigo-500 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-600"
          >
            Save Changes
          </button>
        </div>
      </section>

      {/* Study Preferences */}
      <section className="rounded-2xl border border-slate-700 bg-slate-800 p-5 shadow-lg">
        <h2 className="font-bold text-white">
          Study Preferences
        </h2>

        <p className="mt-1 text-sm text-slate-400">
          Tell the planner how you prefer to study.
        </p>

        <div className="mt-6 space-y-5">
          <SelectField
            label="Preferred Study Time"
            options={[
              "Morning",
              "Afternoon",
              "Evening",
              "Night",
            ]}
          />

          <SelectField
            label="Daily Study Goal"
            options={[
              "1 hour",
              "2 hours",
              "3 hours",
              "4 hours",
              "5+ hours",
            ]}
          />

          <SelectField
            label="Difficulty Level"
            options={[
              "Beginner",
              "Intermediate",
              "Advanced",
            ]}
          />
        </div>
      </section>

      {/* Notifications */}
      <section className="rounded-2xl border border-slate-700 bg-slate-800 p-5 shadow-lg">
        <h2 className="font-bold text-white">
          Notifications
        </h2>

        <p className="mt-1 text-sm text-slate-400">
          Choose which reminders you want to receive.
        </p>

        <div className="mt-6 space-y-4">
          <ToggleRow
            title="Study reminders"
            description="Receive reminders before scheduled study sessions."
            enabled
          />

          <ToggleRow
            title="Task deadlines"
            description="Get notified when an assignment deadline is approaching."
            enabled
          />

          <ToggleRow
            title="Weekly progress"
            description="Receive a weekly summary of your study progress."
            enabled
          />

          <ToggleRow
            title="AI recommendations"
            description="Receive personalized study suggestions."
            enabled={false}
          />
        </div>
      </section>

      {/* Account */}
      <section className="rounded-2xl border border-red-900 bg-red-950/40 p-5">
        <h2 className="font-bold text-red-400">
          Account
        </h2>

        <p className="mt-1 text-sm text-red-300">
          These actions affect your study planner account.
        </p>

        <button
          type="button"
          className="mt-5 rounded-xl border border-red-800 bg-slate-900 px-4 py-2.5 text-sm font-semibold text-red-400 hover:bg-red-950"
        >
          Sign Out
        </button>
      </section>
    </div>
  );
}

function InputField({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div>
      <label className="mb-2 block text-xs font-semibold text-slate-300">
        {label}
      </label>

      <input
        defaultValue={value}
        className="w-full rounded-xl border border-slate-600 bg-slate-900 px-4 py-3 text-sm text-slate-200 outline-none placeholder:text-slate-500 focus:border-indigo-500 focus:bg-slate-950"
      />
    </div>
  );
}

function SelectField({
  label,
  options,
}: {
  label: string;
  options: string[];
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-sm font-semibold text-slate-200">
          {label}
        </p>
      </div>

      <select className="rounded-xl border border-slate-600 bg-slate-900 px-4 py-3 text-sm text-slate-300 outline-none focus:border-indigo-500">
        {options.map((option) => (
          <option
            key={option}
            className="bg-slate-900 text-slate-200"
          >
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

function ToggleRow({
  title,
  description,
  enabled,
}: {
  title: string;
  description: string;
  enabled: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-xl bg-slate-900 p-4">
      <div>
        <p className="text-sm font-semibold text-slate-200">
          {title}
        </p>

        <p className="mt-1 text-xs leading-5 text-slate-400">
          {description}
        </p>
      </div>

      <div
        className={`flex h-6 w-11 shrink-0 items-center rounded-full p-1 ${
          enabled ? "bg-indigo-500" : "bg-slate-700"
        }`}
      >
        <div
          className={`h-4 w-4 rounded-full bg-slate-200 transition ${
            enabled ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </div>
    </div>
  );
}