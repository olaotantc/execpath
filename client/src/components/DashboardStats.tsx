import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, Clock, Target } from "lucide-react";

export default function DashboardStats() {
  //todo: remove mock functionality
  const stats = [
    {
      icon: TrendingUp,
      label: "Progress",
      value: "68%",
      subtext: "Overall completion",
      color: "text-primary"
    },
    {
      icon: Clock,
      label: "Study Hours",
      value: "12.5",
      subtext: "This week",
      color: "text-chart-2"
    },
    {
      icon: Target,
      label: "Next Milestone",
      value: "3 days",
      subtext: "Strategic Leadership",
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
