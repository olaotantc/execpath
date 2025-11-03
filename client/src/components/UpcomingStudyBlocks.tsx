import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useLocation } from "wouter";
import type { StudyBlock } from "@shared/schema";
import { format, isFuture } from "date-fns";

export default function UpcomingStudyBlocks() {
  const { isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();

  const { data: allBlocks = [] } = useQuery<StudyBlock[]>({
    queryKey: ["/api/study-blocks"],
    enabled: isAuthenticated,
    queryFn: async () => {
      const res = await fetch("/api/study-blocks", { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch study blocks");
      return res.json();
    },
  });

  // Filter upcoming blocks (not completed and in the future)
  const upcomingBlocks = allBlocks
    .filter((block) => !block.completed && isFuture(new Date(block.startTime)))
    .sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime())
    .slice(0, 3);

  return (
    <Card data-testid="card-study-blocks">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <CardTitle className="text-lg font-semibold">Upcoming Study Blocks</CardTitle>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setLocation("/calendar")}
          data-testid="button-view-all"
        >
          View All
        </Button>
      </CardHeader>
      <CardContent>
        {upcomingBlocks.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-sm text-muted-foreground">No upcoming study blocks</p>
            <Button
              variant="outline"
              size="sm"
              className="mt-4"
              onClick={() => setLocation("/calendar")}
            >
              Schedule Study Block
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            {upcomingBlocks.map((block) => (
              <div
                key={block.id}
                className="flex items-start gap-4 p-3 rounded-lg border hover-elevate active-elevate-2 cursor-pointer"
                onClick={() => setLocation("/calendar")}
                data-testid={`study-block-${block.id}`}
              >
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium mb-1">{block.title}</h4>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      <span>{format(new Date(block.startTime), "EEE, MMM d")}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      <span>
                        {format(new Date(block.startTime), "h:mm a")} -{" "}
                        {format(new Date(block.endTime), "h:mm a")}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
