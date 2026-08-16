/**
 * AI Assistant Page
 * Server Component
 */

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui";

export default function AIAssistantPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">AI Assistant</h1>
        <p className="text-gray-500 mt-1">
          Get intelligent study recommendations
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>AI Study Assistant</CardTitle>
          <CardDescription>
            Your personal study guide powered by AI
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-96 flex items-center justify-center bg-gray-50 dark:bg-zinc-900 rounded-lg border border-gray-200 dark:border-zinc-800">
            <p className="text-gray-500 text-center">
              AI Assistant interface will be implemented here
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
