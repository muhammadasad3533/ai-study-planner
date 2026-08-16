/**
 * Progress Page
 * Server Component
 */

import { Card, CardContent, CardDescription, CardHeader, CardTitle, ProgressBar, Badge } from "@/components/ui";

export default function ProgressPage() {
  const progressData = [
    {
      subject: "Mathematics",
      overall: 65,
      weekly: 72,
      trend: "up",
    },
    {
      subject: "Physics",
      overall: 40,
      weekly: 45,
      trend: "up",
    },
    {
      subject: "History",
      overall: 100,
      weekly: 100,
      trend: "stable",
    },
    {
      subject: "Chemistry",
      overall: 55,
      weekly: 50,
      trend: "down",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Progress</h1>
        <p className="text-gray-500 mt-1">
          Track your learning progress across all subjects
        </p>
      </div>

      {/* Overall Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <div>
            <p className="text-sm font-medium text-gray-500">Overall Progress</p>
            <p className="text-3xl font-bold text-foreground mt-2">65%</p>
          </div>
        </Card>
        <Card>
          <div>
            <p className="text-sm font-medium text-gray-500">This Week</p>
            <p className="text-3xl font-bold text-foreground mt-2">12.5h</p>
          </div>
        </Card>
        <Card>
          <div>
            <p className="text-sm font-medium text-gray-500">Tasks Completed</p>
            <p className="text-3xl font-bold text-foreground mt-2">24</p>
          </div>
        </Card>
      </div>

      {/* Subject Progress Details */}
      <Card>
        <CardHeader>
          <CardTitle>Subject Progress</CardTitle>
          <CardDescription>
            Detailed progress for each subject
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {progressData.map((data, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium text-foreground">
                    {data.subject}
                  </h4>
                  <div className="flex items-center gap-2">
                    <Badge variant="default">{data.overall}%</Badge>
                    <span
                      className={`text-sm font-medium ${
                        data.trend === "up"
                          ? "text-green-600"
                          : data.trend === "down"
                            ? "text-red-600"
                            : "text-gray-500"
                      }`}
                    >
                      {data.trend === "up" && "↑"}
                      {data.trend === "down" && "↓"}
                      {data.trend === "stable" && "→"}
                    </span>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>Overall</span>
                    <span>{data.overall}%</span>
                  </div>
                  <ProgressBar value={data.overall} showLabel={false} />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
