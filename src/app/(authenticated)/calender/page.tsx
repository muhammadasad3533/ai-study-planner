/**
 * Placeholder pages for remaining routes
 */

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui";

export default function PlaceholderPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Coming Soon</h1>
        <p className="text-gray-500 mt-1">
          This feature is currently under development
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Page Under Construction</CardTitle>
          <CardDescription>
            Check back soon for updates
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600 dark:text-gray-400">
            This page is being developed and will be available soon.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
