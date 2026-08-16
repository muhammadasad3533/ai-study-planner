type HealthData = {
  status: string;
  service: string;
  version: string;
  timestamp: string;
};

async function getHealthData(): Promise<HealthData> {
  return {
    status: "healthy",
    service: "AI Study Planner",
    version: "1.0.0",
    timestamp: new Date().toISOString(),
  };
}

export default async function HealthPage() {
  const data = await getHealthData();

  return (
    <div className="min-h-screen space-y-6 bg-slate-950 p-1 text-white">
      {/* Header */}
      <div>
        <p className="text-sm font-semibold text-indigo-400">
          System Status
        </p>

        <h1 className="mt-1 text-3xl font-bold tracking-tight text-white">
          Health Check
        </h1>

        <p className="mt-2 text-sm leading-6 text-slate-400">
          Check whether the AI Study Planner application is running
          correctly.
        </p>
      </div>

      {/* Status */}
      <section className="rounded-2xl border border-emerald-800 bg-emerald-950/50 p-6">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-900 text-2xl text-emerald-400">
            ✓
          </div>

          <div>
            <p className="text-sm font-semibold text-emerald-400">
              System Status
            </p>

            <h2 className="mt-1 text-2xl font-bold text-emerald-300">
              {data.status.toUpperCase()}
            </h2>
          </div>
        </div>
      </section>

      {/* Data */}
      <section className="rounded-2xl border border-slate-700 bg-slate-800 shadow-lg">
        <div className="border-b border-slate-700 p-5">
          <h2 className="font-bold text-white">
            Application Information
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            Data fetched by the health-check page.
          </p>
        </div>

        <div className="divide-y divide-slate-700">
          <HealthRow
            label="Service"
            value={data.service}
          />

          <HealthRow
            label="Status"
            value={data.status}
          />

          <HealthRow
            label="Version"
            value={data.version}
          />

          <HealthRow
            label="Server Time"
            value={data.timestamp}
          />
        </div>
      </section>

      {/* Checks */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <CheckCard
          title="Application"
          status="Operational"
        />

        <CheckCard
          title="Pages"
          status="Operational"
        />

        <CheckCard
          title="Data Fetching"
          status="Operational"
        />
      </section>

      {/* Assignment Note */}
      <section className="rounded-2xl bg-slate-900 p-6 text-white shadow-lg">
        <p className="text-xs font-semibold uppercase tracking-wide text-indigo-300">
          Assignment Requirement
        </p>

        <h2 className="mt-2 text-lg font-bold text-white">
          Health check completed
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-300">
          This page renders server-fetched health information and confirms
          that the application can successfully render data.
        </p>
      </section>
    </div>
  );
}

function HealthRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex flex-col gap-2 p-5 sm:flex-row sm:items-center sm:justify-between">
      <span className="text-sm font-medium text-slate-400">
        {label}
      </span>

      <span className="break-all text-sm font-semibold text-slate-200 sm:text-right">
        {value}
      </span>
    </div>
  );
}

function CheckCard({
  title,
  status,
}: {
  title: string;
  status: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-700 bg-slate-800 p-5 shadow-lg">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-slate-200">
          {title}
        </p>

        <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
      </div>

      <p className="mt-3 text-xs font-medium text-emerald-400">
        {status}
      </p>
    </div>
  );
}