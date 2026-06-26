import { useEffect, useState } from "react";
import { api } from "@/lib/api";

import {
  mockIntrusionData,
  mockPeakHours,
} from "@/lib/mockData";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  CartesianGrid,
} from "recharts";

import {
  TrendingDown,
  PieChart as PieChartIcon,
  Activity,
  Clock,
} from "lucide-react";

import { cn } from "@/lib/utils";

const PIE_COLORS = [
  "hsl(155, 38%, 18%)",
  "hsl(38, 92%, 50%)",
  "hsl(142, 60%, 40%)",
  "hsl(215, 20%, 55%)",
];

const BEHAVIOUR_COLORS = [
  "hsl(155, 38%, 25%)",
  "hsl(0, 72%, 51%)",
  "hsl(38, 92%, 50%)",
  "hsl(142, 60%, 40%)",
  "hsl(215, 20%, 55%)",
  "hsl(0, 62%, 40%)",
];

const tooltipStyle = {
  background: "hsl(var(--card))",
  border: "1px solid hsl(var(--border))",
  borderRadius: "12px",
  fontSize: "12px",
  padding: "8px 12px",
};

function getHeatColor(count: number) {
  if (count >= 18) return "bg-destructive";
  if (count >= 12) return "bg-alert";
  if (count >= 6) return "bg-alert/50";
  if (count >= 3) return "bg-success/40";
  return "bg-muted";
}

interface BehaviourData {
  behaviour: string;
  count: number;
}

interface AnimalData {
  animal: string;
  count: number;
}

interface AnalyticsResponse {
  total_events: number;
  low_risk: number;
  medium_risk: number;
  high_risk: number;
  behaviour_breakdown: BehaviourData[];
  animal_breakdown: AnimalData[];
}

export default function FarmerCharts() {
  const [animalData, setAnimalData] = useState<AnimalData[]>([]);
  const [behaviourData, setBehaviourData] = useState<BehaviourData[]>([]);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const response = await api.get("/analytics");

        const data: AnalyticsResponse = response.data;

        setAnimalData(data.animal_breakdown);
        setBehaviourData(data.behaviour_breakdown);
      } catch (error) {
        console.error("Failed to fetch analytics:", error);
      }
    };

    fetchAnalytics();
  }, []);

  return (
    <div className="grid lg:grid-cols-2 gap-6">

      {/* Monthly Visits */}
      <Card className="shadow-card">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-base font-semibold">
            <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <TrendingDown className="h-4 w-4 text-primary" />
            </div>
            Animal Visits This Month
          </CardTitle>
          <CardDescription>
            Intrusions vs deterred vs crop damage incidents
          </CardDescription>
        </CardHeader>

        <CardContent>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={mockIntrusionData}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="hsl(var(--border))"
              />

              <XAxis
                dataKey="month"
                tick={{ fontSize: 11 }}
                stroke="hsl(var(--muted-foreground))"
              />

              <YAxis
                tick={{ fontSize: 11 }}
                stroke="hsl(var(--muted-foreground))"
              />

              <Tooltip contentStyle={tooltipStyle} />

              <Bar
                dataKey="intrusions"
                fill="hsl(38, 92%, 50%)"
                radius={[4, 4, 0, 0]}
                name="Total Visits"
              />

              <Bar
                dataKey="deterred"
                fill="hsl(142, 60%, 40%)"
                radius={[4, 4, 0, 0]}
                name="Deterred"
              />

              <Bar
                dataKey="damage"
                fill="hsl(0, 72%, 51%)"
                radius={[4, 4, 0, 0]}
                name="Crop Damage"
              />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Animal Distribution */}
      <Card className="shadow-card">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-base font-semibold">
            <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <PieChartIcon className="h-4 w-4 text-primary" />
            </div>
            Animal Distribution
          </CardTitle>

          <CardDescription>
            Distribution of detected animal species
          </CardDescription>
        </CardHeader>

        <CardContent className="flex items-center gap-4">
          <ResponsiveContainer width="50%" height={200}>
            <PieChart>
              <Pie
                data={animalData}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={75}
                paddingAngle={4}
                dataKey="count"
              >
                {animalData.map((_, i) => (
                  <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                ))}
              </Pie>

              <Tooltip contentStyle={tooltipStyle} />
            </PieChart>
          </ResponsiveContainer>

          <div className="space-y-2.5 flex-1">
            {animalData.map((d, i) => (
              <div key={d.animal} className="flex items-center gap-2">
                <span
                  className="h-3 w-3 rounded-sm flex-shrink-0"
                  style={{
                    backgroundColor:
                      PIE_COLORS[i % PIE_COLORS.length],
                  }}
                />

                <span className="text-xs font-medium flex-1">
                    {d.animal.replace(/_/g, " ")}
                </span>

                <span className="text-xs font-bold">
                  {d.count}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Behaviour Breakdown */}
      <Card className="shadow-card">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-base font-semibold">
            <div className="h-8 w-8 rounded-lg bg-alert/10 flex items-center justify-center">
              <Activity className="h-4 w-4 text-alert" />
            </div>
            Behaviour Breakdown
          </CardTitle>

          <CardDescription>
            Distribution of detected animal behaviours
          </CardDescription>
        </CardHeader>

        <CardContent>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={behaviourData} layout="vertical">
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="hsl(var(--border))"
              />

              <XAxis
                type="number"
                tick={{ fontSize: 11 }}
                stroke="hsl(var(--muted-foreground))"
              />

              <YAxis
                dataKey="behaviour"
                type="category"
                width={120}
                tick={{ fontSize: 11 }}
                stroke="hsl(var(--muted-foreground))"
              />

              <Tooltip contentStyle={tooltipStyle} />

              <Bar
                dataKey="count"
                radius={[0, 4, 4, 0]}
              >
                {behaviourData.map((_, i) => (
                  <Cell
                    key={i}
                    fill={
                      BEHAVIOUR_COLORS[
                        i % BEHAVIOUR_COLORS.length
                      ]
                    }
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Peak Hours */}
      <Card className="shadow-card">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-base font-semibold">
            <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Clock className="h-4 w-4 text-primary" />
            </div>
            Peak Intrusion Hours
          </CardTitle>

          <CardDescription>
            Which hours see the most animal activity
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="grid grid-cols-8 gap-1.5">
            {mockPeakHours.map((h) => (
              <div
                key={h.hour}
                className={cn(
                  "aspect-square rounded-lg flex flex-col items-center justify-center transition-all hover:scale-105",
                  getHeatColor(h.count)
                )}
              >
                <span className="text-[9px] font-bold text-foreground/80">
                  {h.hour}
                </span>

                <span className="text-[8px] text-foreground/60">
                  {h.count}
                </span>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-3 mt-4 justify-center">
            <div className="flex items-center gap-1">
              <span className="h-3 w-3 rounded-sm bg-muted" />
              <span className="text-[10px] text-muted-foreground">
                Low
              </span>
            </div>

            <div className="flex items-center gap-1">
              <span className="h-3 w-3 rounded-sm bg-success/40" />
              <span className="text-[10px] text-muted-foreground">
                Moderate
              </span>
            </div>

            <div className="flex items-center gap-1">
              <span className="h-3 w-3 rounded-sm bg-alert/50" />
              <span className="text-[10px] text-muted-foreground">
                High
              </span>
            </div>

            <div className="flex items-center gap-1">
              <span className="h-3 w-3 rounded-sm bg-alert" />
              <span className="text-[10px] text-muted-foreground">
                Very High
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

    </div>
  );
}