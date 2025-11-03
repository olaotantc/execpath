import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Calendar, Target, MoreVertical } from "lucide-react";

interface GoalCardProps {
  title: string;
  description: string;
  progress: number;
  deadline: string;
  milestones: number;
  completedMilestones: number;
  status: "active" | "completed" | "paused";
}

export default function GoalCard({
  title,
  description,
  progress,
  deadline,
  milestones,
  completedMilestones,
  status
}: GoalCardProps) {
  const statusColors = {
    active: "bg-chart-2/10 text-chart-2 border-chart-2/20",
    completed: "bg-primary/10 text-primary border-primary/20",
    paused: "bg-muted text-muted-foreground border-muted"
  };

  return (
    <Card className="hover-elevate transition-all duration-200" data-testid="card-goal">
      <CardContent className="p-6">
        <div className="space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <h3 className="text-base font-semibold" data-testid="text-goal-title">{title}</h3>
                <Badge className={`${statusColors[status]} border text-xs`}>
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground line-clamp-2">{description}</p>
            </div>
            <Button variant="ghost" size="icon" data-testid="button-goal-menu">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-medium">{progress}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-1 text-muted-foreground">
              <Target className="h-4 w-4" />
              <span>{completedMilestones} / {milestones} milestones</span>
            </div>
            <div className="flex items-center gap-1 text-muted-foreground">
              <Calendar className="h-4 w-4" />
              <span>{deadline}</span>
            </div>
          </div>

          <Button className="w-full" variant="outline" data-testid="button-view-goal">
            View Details
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
