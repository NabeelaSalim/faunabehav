import { useState } from "react";
import { mockFarmerFeedback } from "@/lib/mockData";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MessageSquareWarning, CheckCircle, XCircle, Brain, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

const typeColors = {
  false_alarm: { label: "False Alarm", class: "bg-destructive/15 text-destructive" },
  misclassified: { label: "Misclassified", class: "bg-alert/15 text-alert" },
  timing: { label: "Timing Issue", class: "bg-primary/15 text-primary" },
  confirmed: { label: "Confirmed", class: "bg-success/15 text-success" },
};

export default function FeedbackReview() {
  const { toast } = useToast();
  const [feedback, setFeedback] = useState(mockFarmerFeedback.map(f => ({ ...f, status: f.status as string })));

  const pendingCount = feedback.filter(f => f.status === "pending").length;

  const handleAction = (id: number, action: "useful" | "dismiss") => {
    setFeedback(prev => prev.map(f => f.id === id ? { ...f, status: "reviewed" as const } : f));
    toast({
      title: action === "useful" ? "Marked for Retraining ✅" : "Feedback Dismissed",
      description: action === "useful"
        ? "This feedback will be included in the next retraining dataset."
        : "Feedback has been dismissed.",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
            <MessageSquareWarning className="h-5 w-5 text-primary" />
            Behaviour Feedback Review
          </h2>
          <p className="text-sm text-muted-foreground mt-1">Review farmer-submitted feedback on detection alerts to improve model accuracy</p>
        </div>
        <Badge className={cn(
          "text-sm px-3 py-1",
          pendingCount > 0 ? "bg-alert/15 text-alert" : "bg-success/15 text-success"
        )}>
          {pendingCount} pending review
        </Badge>
      </div>

      <div className="space-y-4">
        {feedback.map(f => {
          const typeInfo = typeColors[f.type];
          const isPending = f.status === "pending";

          return (
            <Card key={f.id} className={cn(
              "shadow-card transition-all",
              isPending ? "border-l-4 border-l-alert" : "opacity-60"
            )}>
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    {/* Header */}
                    <div className="flex items-center gap-2 flex-wrap mb-2">
                      <span className="text-sm font-bold text-foreground">{f.farmerName}</span>
                      <Badge variant="outline" className="text-[10px]">{f.zone}</Badge>
                      <Badge className={cn("text-[10px]", typeInfo.class)}>{typeInfo.label}</Badge>
                      {!isPending && (
                        <Badge className="bg-muted text-muted-foreground text-[10px]">Reviewed</Badge>
                      )}
                    </div>

                    {/* Alert context */}
                    <div className="bg-accent/50 rounded-lg p-3 mb-3">
                      <p className="text-xs text-muted-foreground mb-1">Alert that triggered this feedback:</p>
                      <p className="text-sm text-foreground">
                        <span className="font-semibold">{f.alertSpecies}</span> — {f.alertBehaviour}
                        <span className="text-muted-foreground ml-2">({f.alertTime})</span>
                      </p>
                    </div>

                    {/* Comment */}
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="h-3.5 w-3.5 text-muted-foreground mt-0.5 flex-shrink-0" />
                      <p className="text-sm text-foreground italic">"{f.comment}"</p>
                    </div>
                  </div>

                  {/* Actions */}
                  {isPending && (
                    <div className="flex flex-col gap-2 flex-shrink-0">
                      <Button
                        size="sm"
                        onClick={() => handleAction(f.id, "useful")}
                        className="gap-1.5 text-xs"
                      >
                        <Brain className="h-3 w-3" />
                        Mark for Retraining
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleAction(f.id, "dismiss")}
                        className="gap-1.5 text-xs"
                      >
                        <XCircle className="h-3 w-3" />
                        Dismiss
                      </Button>
                    </div>
                  )}

                  {!isPending && (
                    <CheckCircle className="h-5 w-5 text-success flex-shrink-0" />
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
