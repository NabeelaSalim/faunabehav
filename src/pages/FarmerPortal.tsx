import { useState } from "react";
import { cn } from "@/lib/utils";

import FarmerSidebar from "@/components/farmer/FarmerSidebar";
import TopNavBar from "@/components/farmer/TopNavBar";
import HeroStats from "@/components/farmer/HeroStats";
import LiveCameraFeed from "@/components/farmer/LiveCameraFeed";
import AlertsFeed from "@/components/farmer/AlertsFeed";
import DeterrentControls from "@/components/farmer/DeterrentControls";
import UpcomingEvents from "@/components/farmer/UpcomingEvents";
import FarmerCharts from "@/components/farmer/FarmerCharts";

export default function FarmerPortal() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar — hidden on mobile */}
      <div className="hidden lg:block">
        <FarmerSidebar
          activeTab={activeTab}
          onTabChange={setActiveTab}
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        />
      </div>

      {/* Main content */}
      <div className={cn(
        "transition-all duration-300",
        sidebarCollapsed ? "lg:ml-16" : "lg:ml-56"
      )}>
        <TopNavBar />

        <main className="p-4 md:p-6 max-w-[1400px] mx-auto">
          {activeTab === "dashboard" && (
            <div className="space-y-6">
              {/* Hero Stats */}
              <HeroStats />

              {/* Main grid */}
              <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                  <LiveCameraFeed />
                  <AlertsFeed />
                </div>
                <div className="space-y-6">
                  <DeterrentControls />
                  <UpcomingEvents />
                </div>
              </div>

              {/* Analytics */}
              <FarmerCharts />
            </div>
          )}

          {activeTab === "alerts" && (
            <div className="max-w-3xl">
              <AlertsFeed />
            </div>
          )}

          {activeTab === "cameras" && (
            <div className="max-w-4xl">
              <LiveCameraFeed />
            </div>
          )}

          {activeTab === "analytics" && (
            <FarmerCharts />
          )}

          {activeTab === "settings" && (
            <div className="text-center py-20">
              <div className="h-16 w-16 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">⚙️</span>
              </div>
              <h2 className="text-lg font-semibold text-foreground">Settings</h2>
              <p className="text-sm text-muted-foreground mt-1">Camera URLs, notification preferences, and account settings coming soon.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
