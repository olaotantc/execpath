import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, BookOpen, Calendar, ExternalLink } from "lucide-react";

interface CourseCardProps {
  courseId: number;
  title: string;
  provider: string;
  duration: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  description: string;
  url?: string;
  enrolled?: boolean;
  onEnroll?: (courseId: number) => void;
  isEnrolling?: boolean;
}

export default function CourseCard({
  courseId,
  title,
  provider,
  duration,
  level,
  description,
  url,
  enrolled = false,
  onEnroll,
  isEnrolling = false
}: CourseCardProps) {
  const levelColors = {
    Beginner: "bg-chart-2/10 text-chart-2 border-chart-2/20",
    Intermediate: "bg-chart-3/10 text-chart-3 border-chart-3/20",
    Advanced: "bg-destructive/10 text-destructive border-destructive/20"
  };

  return (
    <Card className="hover-elevate transition-all duration-200" data-testid="card-course">
      <CardContent className="p-6">
        <div className="space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <h3 className="text-base font-semibold mb-1" data-testid="text-course-title">{title}</h3>
              <p className="text-sm text-muted-foreground">{provider}</p>
            </div>
            <Badge className={`${levelColors[level]} border`} data-testid="badge-level">
              {level}
            </Badge>
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
            {description}
          </p>

          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              <span>{duration}</span>
            </div>
            <div className="flex items-center gap-1">
              <BookOpen className="h-4 w-4" />
              <span>Self-paced</span>
            </div>
          </div>

          <div className="flex gap-2">
            {enrolled ? (
              <Button 
                className="flex-1" 
                variant="outline" 
                asChild
                data-testid="button-continue"
              >
                <a href={url} target="_blank" rel="noopener noreferrer">
                  <BookOpen className="h-4 w-4 mr-2" />
                  Continue Learning
                  <ExternalLink className="h-3 w-3 ml-2" />
                </a>
              </Button>
            ) : (
              <>
                <Button 
                  className="flex-1" 
                  onClick={() => onEnroll?.(courseId)}
                  disabled={isEnrolling}
                  data-testid="button-add-path"
                >
                  {isEnrolling ? "Adding..." : "Add to Path"}
                </Button>
                <Button variant="outline" size="icon" data-testid="button-schedule">
                  <Calendar className="h-4 w-4" />
                </Button>
              </>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
