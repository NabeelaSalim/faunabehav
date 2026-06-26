import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "lucide-react";
import { cn } from "@/lib/utils";

interface Event {
  event_id: number;
  device_id: number;
  animal: string;
  behaviour: string;
  confidence: number;
  risk_level: string;
  deterrence_action: string;
  frame_path: string;
  timestamp: string;
}

const riskColors: Record<string, string> = {
  low: "bg-success text-success-foreground",
  medium: "bg-alert text-alert-foreground",
  high: "bg-destructive text-destructive-foreground",
};

export default function UpcomingEvents() {
  const [events, setEvents] = useState<Event[]>([]);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await api.get("/events");
        setEvents(response.data);
      } catch (error) {
        console.error("Failed to fetch events:", error);
      }
    };

    fetchEvents();
  }, []);

  return (
    <Card className="shadow-card">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base font-semibold">
          <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
            <Calendar className="h-4 w-4 text-primary" />
          </div>
          Recent Observations
        </CardTitle>

        <p className="text-xs text-muted-foreground">
          Recent animal detections and behaviour classifications
        </p>
      </CardHeader>

      <CardContent className="space-y-3">
        {events.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            No observations available.
          </div>
        ) : (
          events.map((e, i) => (
            <div
              key={e.event_id}
              className={cn(
                "p-3 rounded-xl border transition-all hover:shadow-card animate-fade-in",
                e.risk_level.toLowerCase() === "high"
                  ? "border-destructive/20 bg-destructive/5"
                  : e.risk_level.toLowerCase() === "medium"
                  ? "border-alert/20 bg-alert/5"
                  : "border-success/20 bg-success/5"
              )}
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="flex items-start gap-3">
                <div
                  className={cn(
                    "flex flex-col items-center justify-center h-12 w-12 rounded-xl flex-shrink-0",
                    e.risk_level.toLowerCase() === "high"
                      ? "bg-destructive/10 text-destructive"
                      : e.risk_level.toLowerCase() === "medium"
                      ? "bg-alert/10 text-alert"
                      : "bg-success/10 text-success"
                  )}
                >
                  <span className="text-[9px] font-semibold uppercase leading-none">
                    ID
                  </span>

                  <span className="text-lg font-bold leading-none mt-0.5">
                    {e.event_id}
                  </span>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-foreground">
                      {e.animal.replace("_", " ")}
                    </p>

                    <Badge
                      className={cn(
                        "text-[9px] ml-auto flex-shrink-0",
                        riskColors[e.risk_level.toLowerCase()]
                      )}
                    >
                      {e.risk_level.toUpperCase()}
                    </Badge>
                  </div>

                  <p className="text-[11px] text-muted-foreground mt-1">
                    Behaviour: {e.behaviour.replace("_", " ")}
                  </p>

                  <p className="text-[11px] text-muted-foreground">
                    Confidence: {(e.confidence * 100).toFixed(0)}%
                  </p>

                  <p className="text-[11px] text-muted-foreground">
                    Action: {e.deterrence_action}
                  </p>

                  <p className="text-[10px] text-muted-foreground mt-1">
                    {new Date(e.timestamp).toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}