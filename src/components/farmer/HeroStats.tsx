import { useEffect, useState } from "react";
import {
  Eye,
  Shield,
  Video,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
} from "lucide-react";
import { api } from "@/lib/api";
import { cn } from "@/lib/utils";

interface DashboardSummary {
  total_events: number;
  high_risk_events: number;
  active_devices: number;  
  deterrence_actions: number;
}

export default function HeroStats() {
  const [summary, setSummary] = useState<DashboardSummary | null>(null);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const response = await api.get("/dashboard/summary");
        setSummary(response.data);
      } catch (error) {
        console.error("Failed to fetch dashboard summary:", error);
      }
    };

    fetchSummary();
  }, []);

  const stats = [
    {
      label: "Animals Detected",
      value: summary?.total_events ?? 0,
      trend: {
        direction: "up" as const,
        value: "Total detections",
      },
      icon: Eye,
      borderColor: "border-l-primary",
      iconBg: "bg-primary/10",
      iconColor: "text-primary",
    },

    {
      label: "Active Devices",
      value: summary?.active_devices ?? 0,
      trend: {
        direction: "up" as const,
        value: "Devices online",
      },
      icon: Video,
      borderColor: "border-l-success",
      iconBg: "bg-success/10",
      iconColor: "text-success",
    },

    {
      label: "High Risk Events",
      value: summary?.high_risk_events ?? 0,
      trend: {
        direction: "up" as const,
        value: "Needs attention",
      },
      icon: AlertTriangle,
      borderColor: "border-l-alert",
      iconBg: "bg-alert/10",
      iconColor: "text-alert",
    },

    {
      label: "Deterrence Actions",
      value: summary?.deterrence_actions ?? 0,
      trend: {
        direction: "up" as const,
        value: "Protective actions taken",
      },
      icon: Shield,
      borderColor: "border-l-destructive",
      iconBg: "bg-destructive/10",
      iconColor: "text-destructive",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((s, i) => (
        <div
          key={s.label}
          className={cn(
            "bg-card rounded-xl border border-border border-l-4 p-4 shadow-card hover:shadow-elevated transition-all duration-200 animate-fade-in",
            s.borderColor
          )}
          style={{ animationDelay: `${i * 80}ms` }}
        >
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <p className="text-xs font-medium text-muted-foreground">
                {s.label}
              </p>

              <p className="text-2xl font-bold text-foreground mt-1">
                {s.value}
              </p>

              <div className="flex items-center gap-1 mt-1.5">
                {s.trend.direction === "up" ? (
                  <TrendingUp className="h-3 w-3 text-alert" />
                ) : (
                  <TrendingDown className="h-3 w-3 text-muted-foreground" />
                )}

                <span className="text-[10px] text-muted-foreground">
                  {s.trend.value}
                </span>
              </div>
            </div>

            <div
              className={cn(
                "h-10 w-10 rounded-xl flex items-center justify-center flex-shrink-0",
                s.iconBg
              )}
            >
              <s.icon className={cn("h-5 w-5", s.iconColor)} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}