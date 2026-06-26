import { useState } from "react";
import { mockSystemLogs, type LogLevel } from "@/lib/mockData";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollText, Download, Filter } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

const levelConfig: Record<LogLevel, { label: string; dot: string; badge: string }> = {
  info: { label: "Info", dot: "bg-success", badge: "bg-success/15 text-success" },
  warning: { label: "Warning", dot: "bg-alert", badge: "bg-alert/15 text-alert" },
  error: { label: "Error", dot: "bg-destructive", badge: "bg-destructive/15 text-destructive" },
};

export default function SystemLogs() {
  const { toast } = useToast();
  const [filter, setFilter] = useState<"all" | LogLevel>("all");

  const filteredLogs = filter === "all"
    ? mockSystemLogs
    : mockSystemLogs.filter(l => l.level === filter);

  const handleExport = () => {
    const content = filteredLogs.map(l => `[${l.timestamp}] [${l.level.toUpperCase()}] [${l.source}] ${l.message}`).join("\n");
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `faunabehav-logs-${new Date().toISOString().slice(0, 10)}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    toast({ title: "Logs Exported", description: `${filteredLogs.length} log entries exported successfully.` });
  };

  const errorCount = mockSystemLogs.filter(l => l.level === "error").length;
  const warningCount = mockSystemLogs.filter(l => l.level === "warning").length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
            <ScrollText className="h-5 w-5 text-primary" />
            System Logs
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Real-time system event feed — {errorCount} errors, {warningCount} warnings
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={handleExport} className="gap-1.5">
          <Download className="h-3.5 w-3.5" />
          Export Logs
        </Button>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-2">
        <Filter className="h-3.5 w-3.5 text-muted-foreground" />
        {(["all", "error", "warning", "info"] as const).map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              "px-3 py-1.5 rounded-full text-xs font-medium transition-all",
              filter === f ? "bg-primary text-primary-foreground" : "bg-accent text-muted-foreground hover:text-foreground"
            )}
          >
            {f === "all" ? `All (${mockSystemLogs.length})` : `${f.charAt(0).toUpperCase() + f.slice(1)} (${mockSystemLogs.filter(l => l.level === f).length})`}
          </button>
        ))}
      </div>

      {/* Log Feed */}
      <Card className="shadow-card">
        <CardContent className="p-0">
          <div className="max-h-[600px] overflow-y-auto">
            {filteredLogs.map(log => {
              const config = levelConfig[log.level];
              return (
                <div
                  key={log.id}
                  className={cn(
                    "flex items-start gap-3 px-5 py-3 border-b border-border/50 hover:bg-accent/20 transition",
                    log.level === "error" && "bg-destructive/3",
                    log.level === "warning" && "bg-alert/3"
                  )}
                >
                  <div className={cn("h-2 w-2 rounded-full mt-1.5 flex-shrink-0", config.dot)} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-mono text-muted-foreground">{log.timestamp}</span>
                      <Badge className={cn("text-[9px]", config.badge)}>{config.label}</Badge>
                      <Badge variant="outline" className="text-[9px]">{log.source}</Badge>
                    </div>
                    <p className="text-sm text-foreground mt-1">{log.message}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
