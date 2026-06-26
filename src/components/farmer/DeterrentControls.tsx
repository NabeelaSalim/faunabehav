import { useState } from "react";
import {
  Volume2,
  Lightbulb,
  Droplets,
  Shield,
  Zap,
  Clock,
} from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

const deterrents = [
  {
    id: "siren",
    label: "Activate Siren",
    icon: Volume2,
    desc: "High-frequency sound deterrent",
    lastTriggered: "3 min ago",
  },

  {
    id: "lights",
    label: "Flash Lights",
    icon: Lightbulb,
    desc: "LED strobe deterrent",
    lastTriggered: "12 min ago",
  },

  {
    id: "sprinkler",
    label: "Water Sprinklers",
    icon: Droplets,
    desc: "Motion-activated water spray",
    lastTriggered: "1 hr ago",
  },
];

export default function DeterrentControls() {
  const [active, setActive] = useState<Record<string, boolean>>({
    siren: true,
    lights: true,
    sprinkler: false,
  });

  // AI mode enabled by default
  const [autoMode, setAutoMode] = useState(true);

  const activeCount = Object.values(active).filter(Boolean).length;

  return (
    <Card className="shadow-card">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-base font-semibold">
            <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Shield className="h-4 w-4 text-primary" />
            </div>

            Deterrence Controls
          </div>

          <div className="flex items-center gap-1.5">
            <span
              className={cn(
                "h-2 w-2 rounded-full",
                activeCount > 0
                  ? "bg-success animate-pulse"
                  : "bg-muted-foreground"
              )}
            />

            <span className="text-xs text-muted-foreground">
              {activeCount}/{deterrents.length} active
            </span>
          </div>
        </CardTitle>

        <p className="text-xs text-muted-foreground">
          AI-controlled wildlife deterrence systems
        </p>
      </CardHeader>

      <CardContent className="space-y-3">
        {/* Auto Mode */}
        <div
          className={cn(
            "flex items-center justify-between p-3 rounded-xl border-2 border-dashed transition-all",
            autoMode
              ? "border-alert bg-alert/5"
              : "border-border bg-accent/30"
          )}
        >
          <div className="flex items-center gap-3">
            <div
              className={cn(
                "h-10 w-10 rounded-xl flex items-center justify-center transition-colors",
                autoMode ? "bg-alert/20" : "bg-muted"
              )}
            >
              <Zap
                className={cn(
                  "h-5 w-5",
                  autoMode ? "text-alert" : "text-muted-foreground"
                )}
              />
            </div>

            <div>
              <p className="text-sm font-semibold text-foreground">
                Auto Mode
              </p>

              <p className="text-[11px] text-muted-foreground">
                AI selects deterrents automatically based on detected behaviour
              </p>
            </div>
          </div>

          <Switch
            checked={autoMode}
            onCheckedChange={setAutoMode}
          />
        </div>

        {/* Individual deterrents */}
        {deterrents.map((d) => (
          <div
            key={d.id}
            className={cn(
              "flex items-center justify-between p-3 rounded-xl border transition-all",
              active[d.id]
                ? "border-success/30 bg-success/5 animate-glow-pulse"
                : "border-border bg-accent/30"
            )}
          >
            <div className="flex items-center gap-3">
              <div
                className={cn(
                  "h-10 w-10 rounded-xl flex items-center justify-center transition-colors",
                  active[d.id] ? "bg-success/20" : "bg-muted"
                )}
              >
                <d.icon
                  className={cn(
                    "h-5 w-5",
                    active[d.id]
                      ? "text-success"
                      : "text-muted-foreground"
                  )}
                />
              </div>

              <div>
                <p className="text-sm font-medium text-foreground">
                  {d.label}
                </p>

                <p className="text-[11px] text-muted-foreground">
                  {d.desc}
                </p>

                {active[d.id] && (
                  <p className="text-[10px] text-muted-foreground flex items-center gap-1 mt-0.5">
                    <Clock className="h-2.5 w-2.5" />
                    Last triggered: {d.lastTriggered}
                  </p>
                )}
              </div>
            </div>

            <Switch
              checked={active[d.id]}
              onCheckedChange={(value) =>
                setActive((prev) => ({
                  ...prev,
                  [d.id]: value,
                }))
              }
              disabled={autoMode}
            />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}