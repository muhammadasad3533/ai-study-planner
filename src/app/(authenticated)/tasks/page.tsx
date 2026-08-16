/**
 * Tasks Page
 * Server Component
 */

import { Card, CardContent, CardDescription, CardHeader, CardTitle, Badge, Button } from "@/components/ui";

export default function TasksPage() {
  const tasks = [
    {
      id: 1,
      title: "Complete Chapter 5 Review",
      subject: "Mathematics",
      priority: "high",
      status: "in-progress",
      dueDate: "2024-01-20",
    },
    {
      id: 2,
      title: "Solve Practice Problems",
      subject: "Physics",
      priority: "medium",
      status: "not-started",
      dueDate: "2024-01-21",
    },
    {
      id: 3,
      title: "Read Chapter 3",
      subject: "History",
      priority: "low",
      status: "completed",
      dueDate: "2024-01-15",
    },
  ];

  const priorityVariant = (priority: string) => {
    switch (priority) {
      case "high":
        return "danger";
      case "medium":
        return "warning";
      case "low":
        return "default";
      default:
        return "info";
    }
  };

  const statusVariant = (status: string) => {
    switch (status) {
      case "completed":
        return "success";
      case "in-progress":
        return "info";
      default:
        return "default";
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Tasks</h1>
          <p className="text-gray-500 mt-1">Manage your study tasks</p>
        </div>
        <Button variant="primary">Add Task</Button>
      </div>

      {/* Tasks List */}
      <Card>
        <CardHeader>
          <CardTitle>Your Tasks</CardTitle>
          <CardDescription>All your study tasks in one place</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {tasks.map((task) => (
              <div
                key={task.id}
                className="flex items-center justify-between p-4 rounded-lg border border-gray-200 dark:border-zinc-800 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-4 flex-1">
                  <input
                    type="checkbox"
                    className="w-5 h-5 rounded cursor-pointer"
                    defaultChecked={task.status === "completed"}
                  />
                  <div className="flex-1">
                    <h4 className="font-medium text-foreground">
                      {task.title}
                    </h4>
                    <p className="text-sm text-gray-500">{task.subject}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Badge variant={priorityVariant(task.priority)}>
                    {task.priority}
                  </Badge>
                  <Badge variant={statusVariant(task.status)}>
                    {task.status}
                  </Badge>
                  <span className="text-sm text-gray-500 w-24">
                    Due: {new Date(task.dueDate).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
