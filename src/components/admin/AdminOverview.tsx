import { mockModelPerformance, mockNodes, mockDetections, mockSystemLogs } from "@/lib/mockData";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Target, AlertTriangle, EyeOff, Clock,
  Wifi, WifiOff, Battery, Signal,
  Camera, Radio, Thermometer, Zap,
  Bell, Activity, CheckCircle, XCircle
} from "lucide-react";
import { cn } from "@/lib/utils";

const nodeIcon: Record<string, React.ElementType> = {
  Camera, Radar: Radio, Thermal: Thermometer, Fence: Zap,
};

const nodeStatus = {
  online: { color: "bg-success/20 text-success", icon: Wifi },
  warning: { color: "bg-alert/20 text-alert", icon: Wifi },
  offline: { color: "bg-destructive/20 text-destructive", icon: WifiOff },
};

function getStatusColor(value: number, thresholds: { green: number; amber: number }) {
  if (value >= thresholds.green) return "border-l-success";
  if (value >= thresholds.amber) return "border-l-alert";
  return "border-l-destructive";
}

function getStatusBadge(value: number, thresholds: { green: number; amber: number }) {
  if (value >= thresholds.green) return { label: "Healthy", class: "bg-success/15 text-success" };
  if (value >= thresholds.amber) return { label: "Attention", class: "bg-alert/15 text-alert" };
  return { label: "Critical", class: "bg-destructive/15 text-destructive" };
}

function getRateStatusColor(value: number, thresholds: { green: number; amber: number }) {
  if (value <= thresholds.green) return "border-l-success";
  if (value <= thresholds.amber) return "border-l-alert";
  return "border-l-destructive";
}

function getRateStatusBadge(value: number, thresholds: { green: number; amber: number }) {
  if (value <= thresholds.green) return { label: "Healthy", class: "bg-success/15 text-success" };
  if (value <= thresholds.amber) return { label: "Attention", class: "bg-alert/15 text-alert" };
  return { label: "Critical", class: "bg-destructive/15 text-destructive" };
}

export default function AdminOverview() {
  const { current } = mockModelPerformance;
  const onlineCount = mockNodes.filter(n => n.status === "online").length;
  const warningCount = mockNodes.filter(n => n.status === "warning").length;
  const offlineCount = mockNodes.filter(n => n.status === "offline").length;
  const daysSinceUpdate = Math.floor((Date.now() - new Date(current.deployedAt).getTime()) / 86400000);

  const topStats = [
    {
      label: "Model Accuracy Today",
      value: `${current.accuracy}%`,
      icon: Target,
      borderColor: getStatusColor(current.accuracy, { green: 93, amber: 88 }),
      badge: getStatusBadge(current.accuracy, { green: 93, amber: 88 }),
    },
    {
      label: "False Alarm Rate",
      value: `${current.falseAlarmRate}%`,
      icon: AlertTriangle,
      borderColor: getRateStatusColor(current.falseAlarmRate, { green: 4, amber: 7 }),
      badge: getRateStatusBadge(current.falseAlarmRate, { green: 4, amber: 7 }),
    },
    {
      label: "Missed Detection Rate",
      value: `${current.missedDetectionRate}%`,
      icon: EyeOff,
      borderColor: getRateStatusColor(current.missedDetectionRate, { green: 4, amber: 8 }),
      badge: getRateStatusBadge(current.missedDetectionRate, { green: 4, amber: 8 }),
    },
    {
      label: "Last Model Update",
      value: `${daysSinceUpdate} days ago`,
      icon: Clock,
      borderColor: daysSinceUpdate <= 7 ? "border-l-success" : daysSinceUpdate <= 21 ? "border-l-alert" : "border-l-destructive",
      badge: daysSinceUpdate <= 7 ? { label: "Recent", class: "bg-success/15 text-success" } : daysSinceUpdate <= 21 ? { label: "Due Soon", class: "bg-alert/15 text-alert" } : { label: "Overdue", class: "bg-destructive/15 text-destructive" },
    },
  ];

  // Model overall status
  const modelHealthy = current.accuracy >= 93 && current.falseAlarmRate <= 5 && current.missedDetectionRate <= 5;

  return (
    <div className="space-y-6">
      {/* Top Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {topStats.map((s, i) => (
          <Card key={s.label} className={cn("shadow-card border-l-4 animate-fade-in", s.borderColor)} style={{ animationDelay: `${i * 60}ms` }}>
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[11px] text-muted-foreground font-medium">{s.label}</p>
                  <p className="text-2xl font-bold text-foreground mt-1">{s.value}</p>
                  <Badge className={cn("text-[9px] mt-1.5", s.badge.class)}>{s.badge.label}</Badge>
                </div>
                <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <s.icon className="h-5 w-5 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Model Status Banner */}
      <Card className={cn("shadow-card border-l-4", modelHealthy ? "border-l-success" : "border-l-alert")}>
        <CardContent className="p-4 flex items-center gap-3">
          {modelHealthy ? (
            <CheckCircle className="h-5 w-5 text-success flex-shrink-0" />
          ) : (
            <AlertTriangle className="h-5 w-5 text-alert flex-shrink-0" />
          )}
          <div>
            <p className="text-sm font-semibold text-foreground">
              {modelHealthy ? "Model Status: Performing Well ✅" : "⚠️ Performance Degrading — Retraining Recommended"}
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              {modelHealthy
                ? `${current.version} is running smoothly with ${current.totalInferences.toLocaleString()} inferences processed.`
                : "Consider initiating a retraining job with recent field data to improve detection accuracy."
              }
            </p>
          </div>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent System Alerts */}
        <Card className="shadow-card">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <Bell className="h-4 w-4 text-alert" />
              Recent System Alerts
            </CardTitle>
            <CardDescription>Latest detection events across all zones</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {mockDetections.slice(0, 4).map(d => (
              <div key={d.id} className={cn(
                "flex items-center gap-3 p-3 rounded-xl border",
                d.severity === "high" ? "border-destructive/20 bg-destructive/5" : "border-border bg-accent/30"
              )}>
                <span className="text-xl">{d.image}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground">{d.species} — <span className="text-muted-foreground">{d.behaviour}</span></p>
                  <p className="text-xs text-muted-foreground">{d.zone} · {d.time} · {d.confidence}%</p>
                </div>
                <Badge className={cn("text-[9px] flex-shrink-0",
                  d.severity === "high" ? "bg-destructive text-destructive-foreground" : "bg-alert text-alert-foreground"
                )}>
                  {d.severity}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Hardware Status */}
        <Card className="shadow-card">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <Activity className="h-4 w-4 text-primary" />
              Hardware Status
            </CardTitle>
            <CardDescription>
              {onlineCount} online · {warningCount} warning · {offlineCount} offline
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              {mockNodes.slice(0, 6).map(node => {
                const Icon = nodeIcon[node.type] || Camera;
                const st = nodeStatus[node.status];
                return (
                  <div key={node.id} className={cn(
                    "p-3 rounded-xl border",
                    node.status === "offline" ? "border-destructive/20 bg-destructive/5 opacity-60" :
                    node.status === "warning" ? "border-alert/20 bg-alert/5" :
                    "border-border bg-card"
                  )}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-1.5">
                        <Icon className="h-3.5 w-3.5 text-primary" />
                        <span className="text-[11px] font-mono font-bold text-foreground">{node.id}</span>
                      </div>
                      <Badge className={cn("text-[8px]", st.color)}>{node.status}</Badge>
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5 text-[10px]">
                        <Battery className="h-2.5 w-2.5 text-muted-foreground" />
                        <Progress value={node.battery} className="h-1 flex-1" />
                        <span className="text-muted-foreground w-6 text-right">{node.battery}%</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-[10px]">
                        <Signal className="h-2.5 w-2.5 text-muted-foreground" />
                        <Progress value={node.signal} className="h-1 flex-1" />
                        <span className="text-muted-foreground w-6 text-right">{node.signal}%</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Logs Snippet */}
      <Card className="shadow-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Recent System Activity</CardTitle>
          <CardDescription>Latest events from all services</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-1.5">
            {mockSystemLogs.slice(0, 5).map(log => (
              <div key={log.id} className="flex items-start gap-3 p-2 rounded-lg hover:bg-accent/30 transition">
                <div className={cn(
                  "h-2 w-2 rounded-full mt-1.5 flex-shrink-0",
                  log.level === "error" ? "bg-destructive" : log.level === "warning" ? "bg-alert" : "bg-success"
                )} />
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-foreground">{log.message}</p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">{log.source} · {log.timestamp}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
