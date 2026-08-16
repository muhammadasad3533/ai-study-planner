/**
 * Study Plan Page
 * Server Component
 */

import { Card, CardContent, CardDescription, CardHeader, CardTitle, Button, Badge, ProgressBar } from "@/components/ui";

export default function StudyPlanPage() {
  const studyPlans = [
    {
      id: 1,
      title: "Mathematics Preparation",
      subject: "Mathematics",
      progress: 65,
      startDate: "2024-01-01",
      endDate: "2024-02-28",
      status: "in-progress",
    },
    {
      id: 2,
      title: "Physics Chapter Series",
      subject: "Physics",
      progress: 40,
      startDate: "2024-01-10",
      endDate: "2024-03-15",
      status: "in-progress",
    },
    {
      id: 3,
      title: "History Comprehensive",
      subject: "History",
      progress: 100,
      startDate: "2023-12-01",
      endDate: "2024-01-15",
      status: "completed",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Study Plans</h1>
          <p className="text-gray-500 mt-1">Create and manage your study plans</p>
        </div>
        <Button variant="primary">New Plan</Button>
      </div>

      {/* Study Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {studyPlans.map((plan) => (
          <Card key={plan.id} hoverable>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle>{plan.title}</CardTitle>
                  <CardDescription>{plan.subject}</CardDescription>
                </div>
                <Badge
                  variant={
                    plan.status === "completed" ? "success" : "info"
                  }
                >
                  {plan.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <ProgressBar
                  value={plan.progress}
                  variant={
                    plan.progress === 100
                      ? "success"
                      : plan.progress >= 50
                        ? "default"
                        : "warning"
                  }
                />
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-500">Start Date</p>
                    <p className="font-medium text-foreground">
                      {new Date(plan.startDate).toLocaleDateString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500">End Date</p>
                    <p className="font-medium text-foreground">
                      {new Date(plan.endDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <Button className="w-full mt-2" variant="secondary">
                  View Details
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
