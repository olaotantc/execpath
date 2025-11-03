import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Plus } from "lucide-react";

export default function RecommendationsPanel() {
  //todo: remove mock functionality
  const recommendations = [
    {
      title: "Negotiation Strategies",
      provider: "Stanford Online",
      match: 95,
      duration: "4 weeks"
    },
    {
      title: "Financial Decision Making",
      provider: "MIT OpenCourseWare",
      match: 88,
      duration: "6 weeks"
    },
    {
      title: "Team Dynamics",
      provider: "Coursera",
      match: 82,
      duration: "3 weeks"
    }
  ];

  return (
    <Card data-testid="card-recommendations">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          Recommended for You
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {recommendations.map((course, index) => (
            <div
              key={index}
              className="p-4 rounded-lg border hover-elevate transition-all duration-200"
              data-testid={`recommendation-${index}`}
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <h4 className="text-sm font-medium mb-1">{course.title}</h4>
                    <p className="text-xs text-muted-foreground">{course.provider}</p>
                  </div>
                  <Badge className="bg-primary/10 text-primary border-primary/20 border text-xs">
                    {course.match}% match
                  </Badge>
                </div>
                
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs text-muted-foreground">{course.duration}</span>
                  <Button size="sm" variant="outline" data-testid={`button-add-${index}`}>
                    <Plus className="h-3 w-3 mr-1" />
                    Add
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
