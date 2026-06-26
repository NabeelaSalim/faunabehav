import { useEffect, useState } from "react";
import { api } from "@/lib/api";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import {
  Bell,
  ChevronDown,
  ChevronUp,
  Shield,
  X,
  Video,
} from "lucide-react";

import { cn } from "@/lib/utils";

interface Alert {
  alert_id: number;
  event_id: number;
  risk_level: string;
  deterrence_action: string;
  status: string;
}

interface Event {
  event_id: number;
  animal: string;
  behaviour: string;
  confidence: number;
  risk_level: string;
  deterrence_action: string;
  timestamp: string;
}

interface AlertCard {
  id: number;
  animal: string;
  behaviour: string;
  confidence: number;
  risk_level: string;
  deterrence_action: string;
  timestamp: string;
  status: string;
}

type FilterType = "all" | "high" | "medium" | "low" | "resolved";

const riskColors = {
  high: "bg-destructive text-destructive-foreground",
  medium: "bg-alert text-alert-foreground",
  low: "bg-success text-success-foreground",
};

export default function AlertsFeed() {
  const [filter, setFilter] = useState<FilterType>("all");
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [alerts, setAlerts] = useState<AlertCard[]>([]);

  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        const alertsResponse = await api.get("/alerts");
        const eventsResponse = await api.get("/events");

        const alertsData: Alert[] = alertsResponse.data;
        const eventsData: Event[] = eventsResponse.data;

        const mergedAlerts: AlertCard[] = alertsData
          .map((alert) => {
            const event = eventsData.find(
              (e) => e.event_id === alert.event_id
            );

            if (!event) return null;

            return {
              id: alert.alert_id,
              animal: event.animal,
              behaviour: event.behaviour,
              confidence: event.confidence,
              risk_level: alert.risk_level,
              deterrence_action: alert.deterrence_action,
              timestamp: event.timestamp,
              status: alert.status,
            };
          })
          .filter(Boolean) as AlertCard[];

        setAlerts(mergedAlerts);
      } catch (error) {
        console.error("Failed to fetch alerts:", error);
      }
    };

    fetchAlerts();
  }, []);

  const filters: { label: string; value: FilterType }[] = [
    { label: "All", value: "all" },
    { label: "High Risk", value: "high" },
    { label: "Medium", value: "medium" },
    { label: "Low", value: "low" },
    { label: "Resolved", value: "resolved" },
  ];

  const filtered = alerts.filter((d) => {
    if (filter === "all") return true;

    if (filter === "resolved") {
      return d.status.toLowerCase() === "resolved";
    }

    return (
      d.risk_level.toLowerCase() === filter &&
      d.status.toLowerCase() !== "resolved"
    );
  });

  return (
    <Card className="shadow-card">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base font-semibold">
          <div className="h-8 w-8 rounded-lg bg-alert/10 flex items-center justify-center">
            <Bell className="h-4 w-4 text-alert" />
          </div>

          Recent Alerts

          <span className="ml-auto text-[10px] font-medium px-2.5 py-1 rounded-full bg-alert/10 text-alert">
            {
              alerts.filter(
                (d) => d.status.toLowerCase() !== "resolved"
              ).length
            }{" "}
            active
          </span>
        </CardTitle>

        <p className="text-xs text-muted-foreground">
          Animal intrusion alerts with behaviour classification
        </p>

        <div className="flex gap-1.5 mt-3 flex-wrap">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={cn(
                "px-3 py-1 rounded-full text-[11px] font-medium transition-all",
                filter === f.value
                  ? "bg-primary text-primary-foreground"
                  : "bg-accent text-muted-foreground hover:text-foreground"
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
      </CardHeader>

      <CardContent className="space-y-2.5">
        {filtered.length === 0 && (
          <div className="text-center py-8">
            <Shield className="h-10 w-10 mx-auto text-success/40 mb-3" />
            <p className="text-sm font-medium text-muted-foreground">
              All clear!
            </p>
            <p className="text-xs text-muted-foreground/70">
              No alerts matching this filter
            </p>
          </div>
        )}

        {filtered.map((d, i) => (
          <div
            key={d.id}
            className={cn(
              "rounded-xl border transition-all hover:shadow-card animate-fade-in overflow-hidden",
              d.risk_level.toLowerCase() === "high" &&
                d.status.toLowerCase() !== "resolved"
                ? "border-destructive/30 bg-destructive/5"
                : d.risk_level.toLowerCase() === "medium" &&
                  d.status.toLowerCase() !== "resolved"
                ? "border-alert/30 bg-alert/5"
                : "border-border bg-card"
            )}
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <button
              className="w-full flex items-center gap-3 p-3 text-left"
              onClick={() =>
                setExpandedId(expandedId === d.id ? null : d.id)
              }
            >
              <div className="h-14 w-14 rounded-lg border border-border flex items-center justify-center bg-muted">
                <Shield className="h-6 w-6 text-primary" />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-semibold text-sm text-foreground">
                    {d.animal.replace("_", " ")}
                  </span>

                  <span className="text-[11px] font-medium text-muted-foreground">
                    {d.behaviour.replace("_", " ")}
                  </span>

                  <Badge
                    className={cn(
                      "text-[10px] ml-auto",
                      riskColors[
                        d.risk_level.toLowerCase() as keyof typeof riskColors
                      ]
                    )}
                  >
                    {d.risk_level}
                  </Badge>
                </div>

                <p className="text-xs text-muted-foreground mt-0.5">
                  🕐 {new Date(d.timestamp).toLocaleTimeString()} ·{" "}
                  {(d.confidence * 100).toFixed(0)}% confidence
                </p>
              </div>

              {expandedId === d.id ? (
                <ChevronUp className="h-4 w-4 text-muted-foreground" />
              ) : (
                <ChevronDown className="h-4 w-4 text-muted-foreground" />
              )}
            </button>

            {expandedId === d.id && (
              <div className="px-3 pb-3 pt-0 border-t border-border/50">
                <div className="flex gap-2 mt-3">
                  <Button size="sm" className="text-xs gap-1 flex-1">
                    <Shield className="h-3 w-3" />
                    Activate Deterrent
                  </Button>

                  <Button
                    size="sm"
                    variant="outline"
                    className="text-xs gap-1 flex-1"
                  >
                    <Video className="h-3 w-3" />
                    View Camera
                  </Button>

                  <Button
                    size="sm"
                    variant="ghost"
                    className="text-xs gap-1"
                  >
                    <X className="h-3 w-3" />
                    Dismiss
                  </Button>
                </div>

                <p className="text-[10px] text-muted-foreground mt-2">
                  Deterrent used:
                  <span className="font-medium text-foreground">
                    {" "}
                    {d.deterrence_action}
                  </span>
                </p>
              </div>
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}