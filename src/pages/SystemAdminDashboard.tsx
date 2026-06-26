import { useState } from "react";
import { cn } from "@/lib/utils";

import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminTopNav from "@/components/admin/AdminTopNav";
import AdminOverview from "@/components/admin/AdminOverview";
import ModelPerformance from "@/components/admin/ModelPerformance";
import BehaviourDatabase from "@/components/admin/BehaviourDatabase";
import ModelRetraining from "@/components/admin/ModelRetraining";
import FeedbackReview from "@/components/admin/FeedbackReview";
import SystemLogs from "@/components/admin/SystemLogs";

const tabs = [
  { id: "overview", label: "Overview" },
  { id: "performance", label: "Performance" },
  { id: "behaviour", label: "Behaviour" },
  { id: "retraining", label: "Retraining" },
  { id: "feedback", label: "Feedback" },
  { id: "logs", label: "Logs" },
  { id: "settings", label: "Settings" },
];

export default function SystemAdminDashboard() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="min-h-screen bg-background">
      <div className="hidden lg:block">
        <AdminSidebar
          activeTab={activeTab}
          onTabChange={setActiveTab}
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        />
      </div>

      <div className={cn(
        "transition-all duration-300",
        sidebarCollapsed ? "lg:ml-16" : "lg:ml-56"
      )}>
        <AdminTopNav />

        {/* Mobile nav */}
        <div className="lg:hidden flex gap-1.5 px-4 py-3 overflow-x-auto border-b border-border bg-card">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all",
                activeTab === tab.id ? "bg-primary text-primary-foreground" : "bg-accent text-muted-foreground"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <main className="p-4 md:p-6 max-w-[1400px] mx-auto">
          {activeTab === "overview" && <AdminOverview />}
          {activeTab === "performance" && <ModelPerformance />}
          {activeTab === "behaviour" && <BehaviourDatabase />}
          {activeTab === "retraining" && <ModelRetraining />}
          {activeTab === "feedback" && <FeedbackReview />}
          {activeTab === "logs" && <SystemLogs />}

          {activeTab === "settings" && (
            <div className="text-center py-20">
              <div className="h-16 w-16 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">⚙️</span>
              </div>
              <h2 className="text-lg font-semibold text-foreground">System Settings</h2>
              <p className="text-sm text-muted-foreground mt-1">Model configuration, API keys, and system preferences coming soon.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
