import ChatInterface from "@/components/ai-assistant/ChatInterface";

export default function AIAssistantPage() {
  return (
    <div className="min-h-screen space-y-6 bg-slate-950 p-1 text-white">
      {/* Page Header */}
      <div>
        <p className="text-sm font-semibold text-indigo-400">
          Personalized Learning
        </p>

        <h1 className="mt-1 text-3xl font-bold tracking-tight text-white">
          AI Study Assistant
        </h1>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
          Get personalized study advice, create study plans, understand
          difficult topics, and improve your productivity with AI.
        </p>
      </div>

      {/* AI Capabilities */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <FeatureCard
          icon="✦"
          title="Smart Planning"
          description="Create personalized study schedules based on your goals."
        />

        <FeatureCard
          icon="?"
          title="Learn Better"
          description="Ask questions and get explanations for difficult topics."
        />

        <FeatureCard
          icon="↗"
          title="Track Progress"
          description="Get recommendations based on your study performance."
        />
      </div>

      {/* Chat */}
      <ChatInterface />
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: string;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-700 bg-slate-800 p-4 shadow-lg transition hover:border-slate-600 hover:bg-slate-750">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-950 font-bold text-indigo-400">
          {icon}
        </div>

        <div>
          <h2 className="text-sm font-bold text-white">
            {title}
          </h2>

          <p className="mt-1 text-xs leading-5 text-slate-400">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}