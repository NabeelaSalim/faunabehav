import { useEffect, useMemo, useState } from "react";
import { api } from "@/lib/api";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";

import {
  History,
  Search,
  Camera,
} from "lucide-react";

interface Observation {
  event_id: number;
  animal: string;
  behaviour: string;
  confidence: number;
  risk_level: string;
  frame_path: string;
  timestamp: string;
  device_id: number;
}

export default function ObservationHistory() {
  const [observations, setObservations] = useState<Observation[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchObservations();
  }, []);

  async function fetchObservations() {
    try {
      const response = await api.get("/observations");
      setObservations(response.data);
    } catch (err) {
      console.error("Failed to fetch observations", err);
    } finally {
      setLoading(false);
    }
  }

  const filteredObservations = useMemo(() => {
    return [...observations]
      .sort(
        (a, b) =>
          new Date(b.timestamp).getTime() -
          new Date(a.timestamp).getTime()
      )
      .filter((obs) => {
        const keyword = search.toLowerCase();

        return (
          obs.animal.toLowerCase().includes(keyword) ||
          obs.behaviour.toLowerCase().includes(keyword)
        );
      });
  }, [observations, search]);

  const getRiskBadge = (risk: string) => {
    switch (risk.toLowerCase()) {
      case "high":
        return (
          <Badge className="bg-red-500 hover:bg-red-500">
            🔴 HIGH
          </Badge>
        );

      case "medium":
        return (
          <Badge className="bg-yellow-500 hover:bg-yellow-500 text-black">
            🟡 MEDIUM
          </Badge>
        );

      default:
        return (
          <Badge className="bg-green-600 hover:bg-green-600">
            🟢 LOW
          </Badge>
        );
    }
  };

  return (
    <Card className="shadow-card">

      <CardHeader className="flex flex-row items-center justify-between">

        <CardTitle className="flex items-center gap-2">
          <History className="h-5 w-5" />
          Observation History
        </CardTitle>

        <Badge variant="secondary">
          {filteredObservations.length} Records
        </Badge>

      </CardHeader>

      <CardContent className="space-y-4">

        <div className="relative">

          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />

          <Input
            placeholder="Search animal or behaviour..."
            className="pl-10"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

        </div>

        {loading ? (

          <p className="text-muted-foreground">
            Loading observations...
          </p>

        ) : filteredObservations.length === 0 ? (

          <p className="text-muted-foreground">
            No observations found.
          </p>

        ) : (

          <div className="overflow-x-auto">

            <Table>

              <TableHeader>

                <TableRow>

                  <TableHead>Snapshot</TableHead>

                  <TableHead>Animal</TableHead>

                  <TableHead>Behaviour</TableHead>

                  <TableHead>Risk</TableHead>

                  <TableHead>Confidence</TableHead>

                  <TableHead>Camera</TableHead>

                  <TableHead>Date</TableHead>

                </TableRow>

              </TableHeader>

              <TableBody>

                {filteredObservations.map((obs) => (

                  <TableRow key={obs.event_id}>

                    <TableCell>

                      <img
                        src={`http://localhost:8000/${obs.frame_path}`}
                        alt="Observation"
                        className="h-16 w-24 rounded-lg border object-cover"
                        onError={(e) => {
                          e.currentTarget.src =
                            "https://placehold.co/120x80?text=No+Image";
                        }}
                      />

                    </TableCell>

                    <TableCell className="font-medium capitalize">

                      {obs.animal
                        .replace(/_/g, " ")
                        .replace(/\b\w/g, (c) => c.toUpperCase())}

                    </TableCell>

                    <TableCell className="capitalize">

                      {obs.behaviour
                        .replace(/_/g, " ")
                        .replace(/\b\w/g, (c) => c.toUpperCase())}

                    </TableCell>

                    <TableCell>

                      {getRiskBadge(obs.risk_level)}

                    </TableCell>

                    <TableCell className="min-w-[170px]">

                      <div className="space-y-2">

                        <Progress
                          value={obs.confidence * 100}
                        />

                        <span className="text-xs font-medium">
                          {(obs.confidence * 100).toFixed(1)}%
                        </span>

                      </div>

                    </TableCell>

                    <TableCell>

                      <div className="flex items-center gap-2">

                        <Camera className="h-4 w-4" />

                        Camera {obs.device_id}

                      </div>

                    </TableCell>

                    <TableCell className="text-sm">

                      {new Date(
                        obs.timestamp
                      ).toLocaleString("en-MY", {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}

                    </TableCell>

                  </TableRow>

                ))}

              </TableBody>

            </Table>

          </div>

        )}

      </CardContent>

    </Card>
  );
}