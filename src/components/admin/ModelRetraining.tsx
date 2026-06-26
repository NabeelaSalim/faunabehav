import { mockRetrainingJobs, type RetrainingStatus } from "@/lib/mockData";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RotateCcw, Play, Rocket, CheckCircle, XCircle, Clock, Database, FlaskConical } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const statusConfig: Record<RetrainingStatus, { label: string; color: string; icon: React.ElementType }> = {
  pending: { label: "Pending", color: "bg-muted text-muted-foreground", icon: Clock },
  training: { label: "Training", color: "bg-alert text-alert-foreground", icon: RotateCcw },
  validating: { label: "Validating", color: "bg-primary text-primary-foreground", icon: FlaskConical },
  ready: { label: "Ready to Deploy", color: "bg-success text-success-foreground", icon: CheckCircle },
  deployed: { label: "Deployed", color: "bg-primary text-primary-foreground", icon: Rocket },
  rejected: { label: "Rejected", color: "bg-destructive text-destructive-foreground", icon: XCircle },
};

export default function ModelRetraining() {
  const { toast } = useToast();
  const [jobs, setJobs] = useState(mockRetrainingJobs);

  const handleDeploy = (id: string) => {
    setJobs(prev => prev.map(j => j.id === id ? { ...j, status: "deployed" as RetrainingStatus } : j));
    toast({ title: "Model Deployed ✅", description: `Retraining job ${id} has been deployed to production.` });
  };

  const handleReject = (id: string) => {
    setJobs(prev => prev.map(j => j.id === id ? { ...j, status: "rejected" as RetrainingStatus } : j));
    toast({ title: "Model Rejected", description: `Retraining job ${id} has been rejected.`, variant: "destructive" });
  };

  const handleInitiate = () => {
    const newJob = {
      id: `RT-${String(jobs.length + 1).padStart(3, "0")}`,
      version: "v3.3.1-rc1",
      status: "training" as RetrainingStatus,
      startedAt: new Date().toISOString().slice(0, 16).replace("T", " "),
      completedAt: null as string | null,
      datasetSize: 16200,
      newSamples: 780,
      validationAccuracy: 0,
      validationF1: 0,
      improvementVsCurrent: "—",
      initiatedBy: "Admin (Manual)",
      notes: "Manual retraining initiated with latest field data.",
    };
    setJobs(prev => [newJob as any, ...prev]);
    toast({ title: "Retraining Started 🔄", description: "A new model retraining job has been initiated." });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
            <RotateCcw className="h-5 w-5 text-primary" />
            Model Retraining
          </h2>
          <p className="text-sm text-muted-foreground mt-1">Initiate, validate, and deploy retrained detection models</p>
        </div>
        <Button onClick={handleInitiate} className="gap-2">
          <Play className="h-4 w-4" />
          Initiate Retraining
        </Button>
      </div>

      {/* Pipeline Visualization */}
      <Card className="shadow-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Retraining Pipeline</CardTitle>
          <CardDescription>Steps: Initiate → Train → Validate → Deploy</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between gap-2">
            {["Initiate", "Training", "Validation", "Approval", "Deploy"].map((step, i) => (
              <div key={step} className="flex items-center gap-2 flex-1">
                <div className={cn(
                  "flex flex-col items-center gap-1 flex-1",
                )}>
                  <div className={cn(
                    "h-10 w-10 rounded-full flex items-center justify-center text-xs font-bold",
                    i <= 3 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                  )}>
                    {i + 1}
                  </div>
                  <span className="text-[10px] font-medium text-muted-foreground text-center">{step}</span>
                </div>
                {i < 4 && (
                  <div className={cn(
                    "h-0.5 flex-1 rounded",
                    i < 3 ? "bg-primary" : "bg-muted"
                  )} />
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Retraining Jobs */}
      <div className="space-y-4">
        {jobs.map((job) => {
          const config = statusConfig[job.status];
          const StatusIcon = config.icon;
          return (
            <Card key={job.id} className={cn(
              "shadow-card transition-all",
              job.status === "ready" && "ring-2 ring-success/30"
            )}>
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-base font-bold text-foreground font-mono">{job.id}</span>
                      <span className="text-sm text-muted-foreground">({job.version})</span>
                      <Badge className={cn("text-[10px] gap-1", config.color)}>
                        <StatusIcon className="h-3 w-3" />
                        {config.label}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">Initiated by: {job.initiatedBy}</p>
                  </div>

                  {job.status === "ready" && (
                    <div className="flex gap-2">
                      <Button size="sm" onClick={() => handleDeploy(job.id)} className="gap-1 text-xs">
                        <Rocket className="h-3 w-3" />
                        Deploy
                      </Button>
                      <Button size="sm" variant="destructive" onClick={() => handleReject(job.id)} className="gap-1 text-xs">
                        <XCircle className="h-3 w-3" />
                        Reject
                      </Button>
                    </div>
                  )}
                </div>

                {/* Stats grid */}
                <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-3">
                  <div className="bg-accent/50 rounded-lg p-2.5">
                    <p className="text-[10px] text-muted-foreground">Dataset</p>
                    <p className="text-sm font-bold text-foreground">{job.datasetSize.toLocaleString()}</p>
                  </div>
                  <div className="bg-accent/50 rounded-lg p-2.5">
                    <p className="text-[10px] text-muted-foreground">New Samples</p>
                    <p className="text-sm font-bold text-foreground">+{job.newSamples.toLocaleString()}</p>
                  </div>
                  <div className="bg-accent/50 rounded-lg p-2.5">
                    <p className="text-[10px] text-muted-foreground">Val. Accuracy</p>
                    <p className="text-sm font-bold text-foreground">{job.validationAccuracy ? `${job.validationAccuracy}%` : "—"}</p>
                  </div>
                  <div className="bg-accent/50 rounded-lg p-2.5">
                    <p className="text-[10px] text-muted-foreground">Val. F1</p>
                    <p className="text-sm font-bold text-foreground">{job.validationF1 ? job.validationF1 : "—"}</p>
                  </div>
                  <div className="bg-accent/50 rounded-lg p-2.5">
                    <p className="text-[10px] text-muted-foreground">vs Current</p>
                    <p className={cn(
                      "text-sm font-bold",
                      job.improvementVsCurrent.startsWith("+") ? "text-success" :
                      job.improvementVsCurrent.startsWith("-") ? "text-destructive" : "text-foreground"
                    )}>
                      {job.improvementVsCurrent}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <p>{job.notes}</p>
                  <p className="flex-shrink-0 ml-4">
                    {job.startedAt} → {job.completedAt || "In progress"}
                  </p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
