/**
 * Subjects Page
 * Server Component
 */

import { Card, CardContent, CardHeader, CardTitle, Button, Badge, ProgressBar } from "@/components/ui";

export default function SubjectsPage() {
  const subjects = [
    {
      id: 1,
      name: "Mathematics",
      color: "bg-blue-500",
      progress: 65,
      tasksCount: 8,
    },
    {
      id: 2,
      name: "Physics",
      color: "bg-purple-500",
      progress: 40,
      tasksCount: 6,
    },
    {
      id: 3,
      name: "History",
      color: "bg-green-500",
      progress: 100,
      tasksCount: 10,
    },
    {
      id: 4,
      name: "Chemistry",
      color: "bg-orange-500",
      progress: 55,
      tasksCount: 7,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Subjects</h1>
          <p className="text-gray-500 mt-1">Manage your study subjects</p>
        </div>
        <Button variant="primary">Add Subject</Button>
      </div>

      {/* Subjects Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {subjects.map((subject) => (
          <Card key={subject.id} hoverable>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <div
                    className={`${subject.color} w-10 h-10 rounded-lg mb-3`}
                  />
                  <CardTitle>{subject.name}</CardTitle>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      Progress
                    </span>
                    <span className="text-sm font-bold text-foreground">
                      {subject.progress}%
                    </span>
                  </div>
                  <ProgressBar value={subject.progress} showLabel={false} />
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">
                    Tasks Completed
                  </span>
                  <Badge variant="default">{subject.tasksCount}</Badge>
                </div>

                <Button className="w-full mt-2" variant="secondary">
                  View Subject
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
