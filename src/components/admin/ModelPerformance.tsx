import {
  mockModelPerformance, mockAccuracyOverTime, mockPerSpeciesAccuracy, mockWeeklyFalseVsMissed, mockPerBehaviourAccuracy
} from "@/lib/mockData";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend,
  BarChart, Bar
} from "recharts";
import { Brain, TrendingUp, TrendingDown, AlertTriangle, EyeOff, Target, Clock, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const tooltipStyle = {
  background: "hsl(var(--card))",
  border: "1px solid hsl(var(--border))",
  borderRadius: "12px",
  fontSize: "12px",
  padding: "8px 12px",
};

function MetricCard({ label, value, unit, icon: Icon, trend, trendLabel, color }: {
  label: string; value: number; unit: string; icon: React.ElementType;
  trend: "up" | "down"; trendLabel: string; color: string;
}) {
  return (
    <Card className="shadow-card">
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-medium text-muted-foreground">{label}</p>
            <p className="text-2xl font-bold text-foreground mt-1">{value}<span className="text-sm font-normal text-muted-foreground">{unit}</span></p>
            <div className="flex items-center gap-1 mt-1">
              {trend === "up" ? (
                <TrendingUp className={cn("h-3 w-3", color === "good" ? "text-success" : "text-destructive")} />
              ) : (
                <TrendingDown className={cn("h-3 w-3", color === "good" ? "text-success" : "text-destructive")} />
              )}
              <span className="text-[10px] text-muted-foreground">{trendLabel}</span>
            </div>
          </div>
          <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <Icon className="h-5 w-5 text-primary" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

const badgeColors: Record<string, string> = {
  "Excellent": "bg-success/15 text-success",
  "Good": "bg-primary/15 text-primary",
  "Fair": "bg-alert/15 text-alert",
  "Needs Improvement": "bg-destructive/15 text-destructive",
};

export default function ModelPerformance() {
  const { current, previous } = mockModelPerformance;
  const modelHealthy = current.accuracy >= 93 && current.falseAlarmRate <= 5 && current.missedDetectionRate <= 5;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
          <Brain className="h-5 w-5 text-primary" />
          Model Performance
        </h2>
        <p className="text-sm text-muted-foreground mt-1">
          Current model: <span className="font-semibold text-foreground">{current.version}</span> · Deployed {current.deployedAt} · {current.totalInferences.toLocaleString()} total inferences
        </p>
      </div>

      {/* Model Status */}
      <Card className={cn("shadow-card border-l-4", modelHealthy ? "border-l-success" : "border-l-alert")}>
        <CardContent className="p-4 flex items-center gap-3">
          {modelHealthy ? (
            <CheckCircle className="h-5 w-5 text-success flex-shrink-0" />
          ) : (
            <AlertTriangle className="h-5 w-5 text-alert flex-shrink-0" />
          )}
          <p className="text-sm font-semibold text-foreground">
            {modelHealthy ? "Model Status: Performing Well ✅" : "⚠️ Performance Degrading — Retraining Recommended"}
          </p>
        </CardContent>
      </Card>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          label="Detection Accuracy"
          value={current.accuracy}
          unit="%"
          icon={Target}
          trend="up"
          trendLabel={`+${(current.accuracy - previous.accuracy).toFixed(1)}% vs ${previous.version}`}
          color="good"
        />
        <MetricCard
          label="False Alarm Rate"
          value={current.falseAlarmRate}
          unit="%"
          icon={AlertTriangle}
          trend="down"
          trendLabel={`${(current.falseAlarmRate - previous.falseAlarmRate).toFixed(1)}% vs prev`}
          color="good"
        />
        <MetricCard
          label="Missed Detection Rate"
          value={current.missedDetectionRate}
          unit="%"
          icon={EyeOff}
          trend="down"
          trendLabel={`${(current.missedDetectionRate - previous.missedDetectionRate).toFixed(1)}% vs prev`}
          color="good"
        />
        <MetricCard
          label="Avg Inference Time"
          value={current.avgInferenceTime}
          unit="ms"
          icon={Clock}
          trend="down"
          trendLabel={`${current.avgInferenceTime - previous.avgInferenceTime}ms vs prev`}
          color="good"
        />
      </div>

      {/* Accuracy Over Time */}
      <Card className="shadow-card">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Detection Accuracy Over Time (Last 30 Days)</CardTitle>
          <CardDescription>Tracking accuracy, false alarm rate, and missed detections over recent weeks</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={mockAccuracyOverTime}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="date" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
              <YAxis tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" domain={[0, 100]} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: "11px" }} />
              <Line type="monotone" dataKey="accuracy" stroke="hsl(142, 60%, 40%)" strokeWidth={2.5} dot={{ r: 4 }} name="Accuracy %" />
              <Line type="monotone" dataKey="falseAlarm" stroke="hsl(38, 92%, 50%)" strokeWidth={2} dot={{ r: 3 }} name="False Alarm %" />
              <Line type="monotone" dataKey="missed" stroke="hsl(0, 72%, 51%)" strokeWidth={2} dot={{ r: 3 }} name="Missed %" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* False Alarm vs Missed Detection per Week */}
      <Card className="shadow-card">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">False Alarm Rate vs Missed Detection Rate per Week</CardTitle>
          <CardDescription>Comparing error types week over week</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={mockWeeklyFalseVsMissed}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="week" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
              <YAxis tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" domain={[0, 10]} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: "11px" }} />
              <Bar dataKey="falseAlarm" name="False Alarm %" fill="hsl(38, 92%, 50%)" radius={[4, 4, 0, 0]} />
              <Bar dataKey="missed" name="Missed %" fill="hsl(0, 72%, 51%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Per-Species Accuracy */}
      <Card className="shadow-card">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Per-Species Detection Accuracy</CardTitle>
          <CardDescription>Accuracy breakdown by animal species</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={mockPerSpeciesAccuracy}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="species" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
              <YAxis tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" domain={[80, 100]} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: "11px" }} />
              <Bar dataKey="accuracy" name="Accuracy %" fill="hsl(142, 60%, 40%)" radius={[4, 4, 0, 0]} />
              <Bar dataKey="falseAlarm" name="False Alarm %" fill="hsl(38, 92%, 50%)" radius={[4, 4, 0, 0]} />
              <Bar dataKey="missed" name="Missed %" fill="hsl(0, 72%, 51%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Per-Behaviour Accuracy Table */}
      <Card className="shadow-card">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Accuracy per Behaviour Class</CardTitle>
          <CardDescription>How well the model recognises each behaviour type</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-muted-foreground bg-accent/30">
                  <th className="text-left py-2.5 px-3 font-medium text-xs">Behaviour</th>
                  <th className="text-left py-2.5 px-3 font-medium text-xs">Accuracy</th>
                  <th className="text-left py-2.5 px-3 font-medium text-xs">Performance</th>
                </tr>
              </thead>
              <tbody>
                {mockPerBehaviourAccuracy.map(row => (
                  <tr key={row.behaviour} className="border-b border-border/50 hover:bg-accent/20 transition">
                    <td className="py-2.5 px-3 font-medium text-foreground">{row.behaviour}</td>
                    <td className="py-2.5 px-3 text-foreground font-mono">{row.accuracy}%</td>
                    <td className="py-2.5 px-3">
                      <Badge className={cn("text-[10px]", badgeColors[row.badge])}>{row.badge}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
