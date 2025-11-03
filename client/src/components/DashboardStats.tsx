import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, Clock, Target } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import type { Goal, StudyBlock } from "@shared/schema";

export default function DashboardStats() {
  const { isAuthenticated } = useAuth();

  const { data: goals = [] } = useQuery<Goal[]>({
    queryKey: ["/api/goals"],
    enabled: isAuthenticated,
  });

  const { data: studyBlocks = [] } = useQuery<StudyBlock[]>({
    queryKey: ["/api/study-blocks"],
    enabled: isAuthenticated,
    queryFn: async () => {
      const res = await fetch("/api/study-blocks", { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch study blocks");
      return res.json();
    },
  });

  // Calculate average progress across all goals
  const averageProgress = goals.length > 0
    ? Math.round(goals.reduce((sum, goal) => sum + goal.progress, 0) / goals.length)
    : 0;

  // Calculate completed study blocks this week
  const now = new Date();
  const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  const completedThisWeek = studyBlocks.filter(
    (block) => block.completed && new Date(block.createdAt) >= weekAgo
  ).length;

  // Calculate active goals
  const activeGoals = goals.filter((goal) => goal.status === "active").length;

  const stats = [
    {
      icon: TrendingUp,
      label: "Progress",
      value: `${averageProgress}%`,
      subtext: "Average across goals",
      color: "text-primary"
    },
    {
      icon: Clock,
      label: "Study Blocks",
      value: completedThisWeek.toString(),
      subtext: "Completed this week",
      color: "text-chart-2"
    },
    {
      icon: Target,
      label: "Active Goals",
      value: activeGoals.toString(),
      subtext: `${goals.length} total`,
      color: "text-chart-3"
    }
  ];

  return (
    <div className="grid md:grid-cols-3 gap-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <Card key={index} className="hover-elevate transition-all duration-200" data-testid={`card-stat-${index}`}>
            <CardContent className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="text-sm text-muted-foreground mb-1">{stat.label}</div>
                  <div className="text-2xl font-bold mb-1">{stat.value}</div>
                  <div className="text-xs text-muted-foreground">{stat.subtext}</div>
                </div>
                <div className={`w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center ${stat.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
