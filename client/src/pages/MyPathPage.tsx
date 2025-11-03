import Navbar from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useQuery } from "@tanstack/react-query";
import { BookOpen, ExternalLink, Clock, Award } from "lucide-react";
import type { Enrollment, Course } from "@shared/schema";

export default function MyPathPage() {
  const { data: enrollments = [], isLoading: enrollmentsLoading } = useQuery<Enrollment[]>({
    queryKey: ["/api/enrollments"],
  });

  const { data: courses = [], isLoading: coursesLoading } = useQuery<Course[]>({
    queryKey: ["/api/courses"],
  });

  const isLoading = enrollmentsLoading || coursesLoading;

  const enrolledCourses = enrollments.map(enrollment => {
    const course = courses.find(c => c.id === enrollment.courseId);
    return {
      enrollment,
      course,
    };
  }).filter(item => item.course !== undefined);

  const inProgressCourses = enrolledCourses.filter(item => 
    item.enrollment.status === "active" || item.enrollment.status === "in_progress"
  );
  const completedCourses = enrolledCourses.filter(item => item.enrollment.status === "completed");

  const levelColors = {
    Beginner: "bg-chart-2/10 text-chart-2 border-chart-2/20",
    Intermediate: "bg-chart-3/10 text-chart-3 border-chart-3/20",
    Advanced: "bg-destructive/10 text-destructive border-destructive/20"
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 bg-background">
        <div className="container mx-auto px-4 py-8 max-w-[1440px]">
          <div className="mb-8">
            <h1 className="text-[28px] leading-[36px] font-bold mb-2" data-testid="text-mypath-title">
              My Learning Path
            </h1>
            <p className="text-base text-muted-foreground">
              Track your progress and continue your learning journey
            </p>
          </div>

          {isLoading ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Loading your courses...</p>
            </div>
          ) : enrolledCourses.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <BookOpen className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg font-semibold mb-2">No courses yet</h3>
                <p className="text-muted-foreground mb-6">
                  Start building your learning path by adding courses from the catalog
                </p>
                <Button asChild>
                  <a href="/courses" data-testid="link-browse-courses">Browse Courses</a>
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-8">
              {inProgressCourses.length > 0 && (
                <div>
                  <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <BookOpen className="h-5 w-5" />
                    In Progress ({inProgressCourses.length})
                  </h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    {inProgressCourses.map(({ enrollment, course }) => (
                      <Card key={enrollment.id} className="hover-elevate" data-testid={`card-course-${course!.id}`}>
                        <CardHeader>
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1">
                              <CardTitle className="text-base mb-1" data-testid="text-course-title">
                                {course!.title}
                              </CardTitle>
                              <p className="text-sm text-muted-foreground">{course!.provider}</p>
                            </div>
                            <Badge className={`${levelColors[course!.level as keyof typeof levelColors]} border`}>
                              {course!.level}
                            </Badge>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <p className="text-sm text-muted-foreground line-clamp-2">
                            {course!.description}
                          </p>

                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-muted-foreground">Progress</span>
                              <span className="font-medium">{enrollment.progress}%</span>
                            </div>
                            <Progress value={enrollment.progress} data-testid="progress-course" />
                          </div>

                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Clock className="h-4 w-4" />
                            <span>{course!.duration}</span>
                          </div>

                          <Button 
                            className="w-full" 
                            asChild
                            data-testid="button-continue-learning"
                          >
                            <a href={course!.url || "#"} target="_blank" rel="noopener noreferrer">
                              <BookOpen className="h-4 w-4 mr-2" />
                              Continue Learning
                              <ExternalLink className="h-3 w-3 ml-2" />
                            </a>
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {completedCourses.length > 0 && (
                <div>
                  <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Award className="h-5 w-5" />
                    Completed ({completedCourses.length})
                  </h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    {completedCourses.map(({ enrollment, course }) => (
                      <Card key={enrollment.id} className="hover-elevate" data-testid={`card-course-${course!.id}`}>
                        <CardHeader>
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1">
                              <CardTitle className="text-base mb-1" data-testid="text-course-title">
                                {course!.title}
                              </CardTitle>
                              <p className="text-sm text-muted-foreground">{course!.provider}</p>
                            </div>
                            <Badge className={`${levelColors[course!.level as keyof typeof levelColors]} border`}>
                              {course!.level}
                            </Badge>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <p className="text-sm text-muted-foreground line-clamp-2">
                            {course!.description}
                          </p>

                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-muted-foreground">Progress</span>
                              <span className="font-medium text-chart-2">Completed ✓</span>
                            </div>
                            <Progress value={100} data-testid="progress-course" />
                          </div>

                          <Button 
                            className="w-full" 
                            variant="outline"
                            asChild
                            data-testid="button-review-course"
                          >
                            <a href={course!.url || "#"} target="_blank" rel="noopener noreferrer">
                              Review Course
                              <ExternalLink className="h-3 w-3 ml-2" />
                            </a>
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
