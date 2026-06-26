import { useState } from "react";
import { Video, WifiOff, Maximize2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

import cameraZoneA from "@/assets/camera-zone-a.jpg";
import cameraZoneB from "@/assets/camera-zone-b.jpg";
import cameraZoneD from "@/assets/camera-zone-d.jpg";

type CameraStatus = "live" | "offline" | "activity";

const cameraFeeds = [
  {
    id: 1,
    name: "Zone A — North Field",
    zone: "Zone A",
    status: "activity" as CameraStatus,
    image: cameraZoneA,
    detection: {
      animal: "Wild Boar",
      behaviour: "Approaching Crops",
      confidence: 96,
      risk: "high" as const,
      action: "Activate Siren"
    }
  },

  {
    id: 2,
    name: "Zone B — East Orchard",
    zone: "Zone B",
    status: "activity" as CameraStatus,
    image: cameraZoneB,
    detection: {
      animal: "Monkey",
      behaviour: "Feeding",
      confidence: 92,
      risk: "medium" as const,
      action: "Flash Lights"
    }
  },

  {
    id: 3,
    name: "Zone C — Paddy Field",
    zone: "Zone C",
    status: "activity" as CameraStatus,
    image: cameraZoneD,
    detection: {
      animal: "Bird",
      behaviour: "Crop Feeding",
      confidence: 89,
      risk: "low" as const,
      action: "Monitor Only"
    }
  },

  {
    id: 4,
    name: "Zone D — West Boundary",
    zone: "Zone D",
    status: "live" as CameraStatus,
    image: cameraZoneD,
    detection: null
  }
];

const riskColors = {
  high: "bg-destructive text-destructive-foreground",
  medium: "bg-alert text-alert-foreground",
  low: "bg-success text-success-foreground",
};

const statusDot = {
  live: "bg-success",
  activity: "bg-destructive animate-pulse",
  offline: "bg-muted-foreground",
};

export default function LiveCameraFeed() {
  const [selectedCamera, setSelectedCamera] = useState(cameraFeeds[0]);

  return (
    <Card className="shadow-card overflow-hidden">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base font-semibold">
          <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
            <Video className="h-4 w-4 text-primary" />
          </div>
          Live Camera Feed
          <span className="ml-auto text-[10px] font-bold px-2.5 py-1 rounded-full bg-destructive text-destructive-foreground animate-pulse">
            ● LIVE
          </span>
        </CardTitle>
        <p className="text-xs text-muted-foreground">Monitor your farm zones in real time</p>
      </CardHeader>
      <CardContent>
        {/* Main feed */}
        <div className="relative aspect-video bg-muted rounded-xl overflow-hidden mb-3">
          {selectedCamera.status !== "offline" && selectedCamera.image ? (
            <img src={selectedCamera.image} alt={selectedCamera.name} className="w-full h-full object-cover" />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-muted-foreground">
                <WifiOff className="h-12 w-12 mx-auto mb-3 opacity-30" />
                <p className="text-sm font-medium">Camera Offline</p>
                <p className="text-xs opacity-60">Check connection in {selectedCamera.zone}</p>
              </div>
            </div>
          )}

          {/* Detection overlay */}
          {selectedCamera.status !== "offline" && (
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-3 left-3">
                <span className="text-xs font-mono bg-card/80 text-foreground px-2.5 py-1 rounded-lg backdrop-blur-sm">
                  {selectedCamera.name}
                </span>
              </div>
              <div className="absolute top-3 right-3 flex items-center gap-2">
                <span className="text-[10px] font-bold px-2 py-1 rounded-lg bg-destructive/90 text-destructive-foreground">
                  ● REC
                </span>
              </div>

              {/* Animal detection overlay */}
              {selectedCamera.detection && (
                <div className="absolute bottom-14 left-3 right-3">
                  <div className="bg-card/90 backdrop-blur-md rounded-xl p-3 border border-border">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-bold text-foreground">{selectedCamera.detection.animal} Detected</p>
                        <div className="text-xs text-muted-foreground mt-1 space-y-1">
  <p>
    Behaviour:
    <span className="font-medium text-foreground">
      {" "}{selectedCamera.detection.behaviour}
    </span>
  </p>

  <p>
    Confidence:
    <span className="font-medium text-foreground">
      {" "}{selectedCamera.detection.confidence}%
    </span>
  </p>

  <p>
    Action:
    <span className="font-medium text-primary">
      {" "}{selectedCamera.detection.action}
    </span>
  </p>
</div>
                      </div>
                      <Badge className={cn("text-[10px]", riskColors[selectedCamera.detection.risk])}>
                        {selectedCamera.detection.risk.toUpperCase()} RISK
                      </Badge>
                    </div>
                  </div>
                </div>
              )}

              <div className="absolute bottom-3 right-3">
                <span className="text-xs font-mono bg-card/80 text-foreground px-2.5 py-1 rounded-lg backdrop-blur-sm">
                  {new Date().toLocaleTimeString()}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Camera selector thumbnails */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {cameraFeeds.map((cam) => (
            <button
              key={cam.id}
              onClick={() => setSelectedCamera(cam)}
              className={cn(
                "relative rounded-xl overflow-hidden border-2 transition-all aspect-video group",
                selectedCamera.id === cam.id
                  ? "border-primary ring-2 ring-primary/20"
                  : "border-border hover:border-primary/50"
              )}
            >
              {cam.image ? (
                <img src={cam.image} alt={cam.zone} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
              ) : (
                <div className="w-full h-full bg-muted flex items-center justify-center">
                  <WifiOff className="h-4 w-4 text-muted-foreground" />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
              <span className="absolute bottom-1.5 left-2 text-[10px] font-medium text-primary-foreground">
                {cam.zone}
              </span>
              <span className={cn(
                "absolute top-1.5 right-2 h-2.5 w-2.5 rounded-full border border-card",
                statusDot[cam.status]
              )} />
            </button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
