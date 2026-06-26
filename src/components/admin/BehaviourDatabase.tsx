import { mockBehaviourHistory, mockBehaviourRules, mockBehaviourCategories, mockBehaviourChangeLog } from "@/lib/mockData";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Database, History, BookOpen, Plus, Search, Edit, Filter } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

const outcomeColors = {
  Deterred: "bg-success text-success-foreground",
  Partial: "bg-alert text-alert-foreground",
  Failed: "bg-destructive text-destructive-foreground",
  Ignored: "bg-muted text-muted-foreground",
};

const priorityColors: Record<string, string> = {
  Critical: "bg-destructive text-destructive-foreground",
  High: "bg-alert text-alert-foreground",
  Medium: "bg-primary text-primary-foreground",
  Low: "bg-muted text-muted-foreground",
};

const riskColors: Record<string, string> = {
  Critical: "bg-destructive text-destructive-foreground",
  High: "bg-alert text-alert-foreground",
  Medium: "bg-primary text-primary-foreground",
  Low: "bg-success text-success-foreground",
};

export default function BehaviourDatabase() {
  const [rules, setRules] = useState(mockBehaviourRules);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "Active" | "Inactive">("all");

  const toggleRule = (id: number) => {
    setRules(prev => prev.map(r => r.id === id ? { ...r, enabled: !r.enabled } : r));
  };

  const filteredCategories = mockBehaviourCategories.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase()) || c.description.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || c.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
          <Database className="h-5 w-5 text-primary" />
          Behaviour Profile Database
        </h2>
        <p className="text-sm text-muted-foreground mt-1">Manage behaviour categories, detection history, and deterrent rules</p>
      </div>

      {/* Behaviour Categories Table */}
      <Card className="shadow-card">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div>
              <CardTitle className="text-base">Behaviour Categories</CardTitle>
              <CardDescription>All defined behaviour classes used by the detection model</CardDescription>
            </div>
            <Button className="gap-1.5" size="sm">
              <Plus className="h-3.5 w-3.5" />
              Add New Behaviour Class
            </Button>
          </div>
          {/* Search & Filter */}
          <div className="flex items-center gap-3 mt-3 flex-wrap">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
              <Input
                placeholder="Search behaviours..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="pl-9 h-9 text-sm"
              />
            </div>
            <div className="flex items-center gap-1.5">
              <Filter className="h-3.5 w-3.5 text-muted-foreground" />
              {(["all", "Active", "Inactive"] as const).map(f => (
                <button
                  key={f}
                  onClick={() => setStatusFilter(f)}
                  className={cn(
                    "px-3 py-1 rounded-full text-xs font-medium transition-all",
                    statusFilter === f ? "bg-primary text-primary-foreground" : "bg-accent text-muted-foreground hover:text-foreground"
                  )}
                >
                  {f === "all" ? "All" : f}
                </button>
              ))}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-muted-foreground bg-accent/30">
                  <th className="text-left py-2.5 px-3 font-medium text-xs">Behaviour Name</th>
                  <th className="text-left py-2.5 px-3 font-medium text-xs">Risk Level</th>
                  <th className="text-left py-2.5 px-3 font-medium text-xs">Training Samples</th>
                  <th className="text-left py-2.5 px-3 font-medium text-xs">Last Updated</th>
                  <th className="text-left py-2.5 px-3 font-medium text-xs">Status</th>
                  <th className="text-right py-2.5 px-3 font-medium text-xs">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredCategories.map(c => (
                  <tr key={c.id} className="border-b border-border/50 hover:bg-accent/20 transition">
                    <td className="py-3 px-3">
                      <p className="font-semibold text-foreground">{c.name}</p>
                      <p className="text-[10px] text-muted-foreground mt-0.5 max-w-xs">{c.description}</p>
                    </td>
                    <td className="py-3 px-3">
                      <Badge className={cn("text-[10px]", riskColors[c.riskLevel])}>{c.riskLevel}</Badge>
                    </td>
                    <td className="py-3 px-3 text-foreground font-mono text-xs">{c.trainingSamples.toLocaleString()}</td>
                    <td className="py-3 px-3 text-muted-foreground text-xs">{c.lastUpdated}</td>
                    <td className="py-3 px-3">
                      <Badge className={cn("text-[10px]", c.status === "Active" ? "bg-success/15 text-success" : "bg-muted text-muted-foreground")}>
                        {c.status}
                      </Badge>
                    </td>
                    <td className="py-3 px-3 text-right">
                      <Button variant="ghost" size="sm" className="gap-1 text-xs text-muted-foreground hover:text-foreground">
                        <Edit className="h-3 w-3" />
                        Update Rules
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Behaviour Rules */}
      <Card className="shadow-card">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <BookOpen className="h-4 w-4 text-alert" />
            Deterrent Rules
          </CardTitle>
          <CardDescription>Configure automated deterrent responses per species and behaviour</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {rules.map(rule => (
              <div
                key={rule.id}
                className={cn(
                  "flex items-center justify-between p-3 rounded-xl border transition-all",
                  rule.enabled ? "border-border bg-card" : "border-border bg-muted/30 opacity-60"
                )}
              >
                <div className="flex items-center gap-4 flex-1 min-w-0">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-semibold text-foreground">{rule.species}</span>
                      <span className="text-xs text-muted-foreground">→</span>
                      <span className="text-sm text-foreground">{rule.behaviour}</span>
                      <Badge className={cn("text-[9px]", priorityColors[rule.priority])}>{rule.priority}</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">Action: {rule.action}</p>
                  </div>
                </div>
                <Switch checked={rule.enabled} onCheckedChange={() => toggleRule(rule.id)} />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Behaviour History */}
      <Card className="shadow-card">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <History className="h-4 w-4 text-primary" />
            Detection History
          </CardTitle>
          <CardDescription>Recent animal behaviour detections and outcomes</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-muted-foreground">
                  <th className="text-left py-2.5 px-2 font-medium text-xs">Timestamp</th>
                  <th className="text-left py-2.5 px-2 font-medium text-xs">Species</th>
                  <th className="text-left py-2.5 px-2 font-medium text-xs">Behaviour</th>
                  <th className="text-left py-2.5 px-2 font-medium text-xs">Zone</th>
                  <th className="text-left py-2.5 px-2 font-medium text-xs">Confidence</th>
                  <th className="text-left py-2.5 px-2 font-medium text-xs">Deterrent</th>
                  <th className="text-left py-2.5 px-2 font-medium text-xs">Outcome</th>
                </tr>
              </thead>
              <tbody>
                {mockBehaviourHistory.map(row => (
                  <tr key={row.id} className="border-b border-border/50 hover:bg-accent/30 transition">
                    <td className="py-2.5 px-2 text-xs text-muted-foreground font-mono">{row.timestamp}</td>
                    <td className="py-2.5 px-2 font-medium text-foreground">{row.species}</td>
                    <td className="py-2.5 px-2 text-foreground">{row.behaviour}</td>
                    <td className="py-2.5 px-2 text-muted-foreground">{row.zone}</td>
                    <td className="py-2.5 px-2 text-foreground">{row.confidence}%</td>
                    <td className="py-2.5 px-2 text-muted-foreground">{row.deterrentUsed || "—"}</td>
                    <td className="py-2.5 px-2">
                      <Badge className={cn("text-[10px]", outcomeColors[row.outcome])}>{row.outcome}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Change Log */}
      <Card className="shadow-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Rule Change History</CardTitle>
          <CardDescription>Recent changes made to behaviour rules and categories</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {mockBehaviourChangeLog.map(entry => (
              <div key={entry.id} className="flex items-start gap-3 p-3 rounded-xl border border-border hover:bg-accent/20 transition">
                <div className="h-2 w-2 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge variant="outline" className="text-[10px]">{entry.action}</Badge>
                    <span className="text-xs text-muted-foreground">{entry.timestamp}</span>
                  </div>
                  <p className="text-sm text-foreground mt-1">{entry.detail}</p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">By: {entry.user}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
