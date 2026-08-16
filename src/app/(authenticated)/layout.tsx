/**
 * AppLayout - Layout component for authenticated pages
 * Features:
 * - Responsive sidebar (hidden on mobile, visible on desktop)
 * - Header with navigation
 * - Main content area
 * - Server Component by default
 */

import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";

interface AppLayoutProps {
  children: React.ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar - Hidden on mobile, visible on lg screens (1024px+) */}
      <div className="hidden lg:flex flex-col w-64 border-r border-border">
        <Sidebar />
      </div>

      {/* Main Content */}
      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Header - Visible on all screens */}
        <Header />

        {/* Page Content */}
        <main className="flex-1 overflow-auto">
          <div className="container mx-auto px-4 py-6 sm:px-6 lg:px-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
