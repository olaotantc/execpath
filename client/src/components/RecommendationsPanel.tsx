import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Plus, Loader2 } from "lucide-react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Recommendation } from "@shared/schema";

export default function RecommendationsPanel() {
  const { isAuthenticated } = useAuth();
  const { toast } = useToast();

  const { data: recommendations = [], isLoading } = useQuery<Recommendation[]>({
    queryKey: ["/api/recommendations"],
    enabled: isAuthenticated,
  });

  const generateRecommendationsMutation = useMutation({
    mutationFn: async () => {
      await apiRequest("POST", "/api/recommendations/generate", undefined);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/recommendations"] });
      toast({ title: "AI recommendations generated successfully!" });
    },
    onError: () => {
      toast({
        title: "Failed to generate recommendations",
        description: "Make sure you have active goals first",
        variant: "destructive",
      });
    },
  });

  return (
    <Card data-testid="card-recommendations">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          Recommended for You
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="text-center py-8">
            <Loader2 className="h-6 w-6 animate-spin mx-auto mb-2 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">Loading recommendations...</p>
          </div>
        ) : recommendations.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-sm text-muted-foreground mb-4">
              No recommendations yet
            </p>
            <Button
              size="sm"
              onClick={() => generateRecommendationsMutation.mutate()}
              disabled={generateRecommendationsMutation.isPending}
              data-testid="button-generate-recommendations"
            >
              {generateRecommendationsMutation.isPending ? (
                <>
                  <Loader2 className="h-3 w-3 mr-2 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="h-3 w-3 mr-2" />
                  Generate AI Recommendations
                </>
              )}
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            {recommendations.slice(0, 3).map((rec, index) => (
              <div
                key={rec.id}
                className="p-4 rounded-lg border hover-elevate transition-all duration-200"
                data-testid={`recommendation-${rec.id}`}
              >
                <div className="space-y-2">
                  <div className="text-xs text-muted-foreground italic">
                    {rec.reasoning || "Recommended based on your goals"}
                  </div>
                  <Button size="sm" variant="outline" className="w-full" data-testid={`button-view-course-${rec.id}`}>
                    View Course
                  </Button>
                </div>
              </div>
            ))}
            {recommendations.length > 3 && (
              <Button
                variant="ghost"
                size="sm"
                className="w-full"
                onClick={() => generateRecommendationsMutation.mutate()}
                disabled={generateRecommendationsMutation.isPending}
              >
                Generate New Recommendations
              </Button>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
