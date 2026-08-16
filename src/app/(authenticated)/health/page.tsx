/**
 * Health Check Page
 * Server Component
 */

import { Card, CardContent, CardDescription, CardHeader, CardTitle, Badge } from "@/components/ui";

export default function HealthPage() {
  const healthChecks = [
    { service: "Database", status: "healthy", latency: "12ms" },
    { service: "API", status: "healthy", latency: "8ms" },
    { service: "Cache", status: "healthy", latency: "2ms" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">System Health</h1>
        <p className="text-gray-500 mt-1">
          Monitor system status and performance
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Service Status</CardTitle>
          <CardDescription>
            Health check information for all services
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {healthChecks.map((check, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 rounded-lg border border-gray-200 dark:border-zinc-800"
              >
                <div>
                  <h4 className="font-medium text-foreground">
                    {check.service}
                  </h4>
                  <p className="text-sm text-gray-500">Latency: {check.latency}</p>
                </div>
                <Badge variant="success">{check.status}</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
