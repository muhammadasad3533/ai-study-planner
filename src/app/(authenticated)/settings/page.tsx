/**
 * Settings Page
 * Server Component
 */

import { Card, CardContent, CardDescription, CardHeader, CardTitle, Button, Input } from "@/components/ui";

export default function SettingsPage() {
  return (
    <div className="space-y-8 max-w-2xl">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Settings</h1>
        <p className="text-gray-500 mt-1">Manage your preferences</p>
      </div>

      {/* Profile Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Profile Settings</CardTitle>
          <CardDescription>Update your profile information</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Input
              label="Full Name"
              placeholder="John Doe"
              defaultValue="John Doe"
            />
            <Input
              label="Email"
              type="email"
              placeholder="john@example.com"
              defaultValue="john@example.com"
            />
            <Input
              label="Daily Goal (hours)"
              type="number"
              placeholder="5"
              defaultValue="5"
            />
            <Button variant="primary">Save Changes</Button>
          </div>
        </CardContent>
      </Card>

      {/* Preferences */}
      <Card>
        <CardHeader>
          <CardTitle>Preferences</CardTitle>
          <CardDescription>Customize your app experience</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-foreground">
                  Dark Mode
                </label>
                <p className="text-sm text-gray-500">
                  Enable dark mode theme
                </p>
              </div>
              <input type="checkbox" className="w-5 h-5 rounded cursor-pointer" />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-foreground">
                  Email Notifications
                </label>
                <p className="text-sm text-gray-500">
                  Receive email updates
                </p>
              </div>
              <input
                type="checkbox"
                className="w-5 h-5 rounded cursor-pointer"
                defaultChecked
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-foreground">
                  Study Reminders
                </label>
                <p className="text-sm text-gray-500">
                  Get daily study reminders
                </p>
              </div>
              <input
                type="checkbox"
                className="w-5 h-5 rounded cursor-pointer"
                defaultChecked
              />
            </div>

            <Button variant="primary" className="w-full mt-4">
              Save Preferences
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Danger Zone */}
      <Card>
        <CardHeader>
          <CardTitle className="text-red-600">Danger Zone</CardTitle>
          <CardDescription>
            Irreversible actions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="danger">Delete Account</Button>
        </CardContent>
      </Card>
    </div>
  );
}
