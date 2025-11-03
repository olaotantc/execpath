import Navbar from "@/components/Navbar";
import CourseCard from "@/components/CourseCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Filter } from "lucide-react";
import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Course, Enrollment } from "@shared/schema";

export default function CoursesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const { toast } = useToast();

  const { data: courses = [], isLoading } = useQuery<Course[]>({
    queryKey: ["/api/courses"],
  });

  const { data: enrollments = [] } = useQuery<Enrollment[]>({
    queryKey: ["/api/enrollments"],
  });

  const enrollMutation = useMutation({
    mutationFn: async (courseId: number) => {
      await apiRequest("POST", "/api/enrollments", { courseId });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/enrollments"] });
      toast({
        title: "Course added to your path",
        description: "You can now track your progress on this course",
      });
    },
    onError: () => {
      toast({
        title: "Failed to add course",
        description: "Please try again",
        variant: "destructive",
      });
    },
  });

  const enrolledCourseIds = new Set(enrollments.map(e => e.courseId));

  const filteredCourses = courses.filter((course) =>
    searchQuery
      ? course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.provider.toLowerCase().includes(searchQuery.toLowerCase())
      : true
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 bg-background">
        <div className="container mx-auto px-4 py-8 max-w-[1440px]">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-[28px] leading-[36px] font-bold mb-2" data-testid="text-courses-title">
              Course Catalog
            </h1>
            <p className="text-base text-muted-foreground">
              Curated courses from top providers, matched to your goals
            </p>
          </div>

          {/* Search & Filters */}
          <div className="flex flex-wrap gap-3 mb-8">
            <div className="relative flex-1 min-w-[300px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search courses..."
                className="pl-9"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                data-testid="input-search-courses"
              />
            </div>
            <Button variant="outline" data-testid="button-filters">
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </div>

          {/* Courses Grid */}
          {isLoading ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Loading courses...</p>
            </div>
          ) : filteredCourses.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                {searchQuery ? `No courses found matching "${searchQuery}"` : "No courses available"}
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCourses.map((course) => (
                <CourseCard
                  key={course.id}
                  courseId={course.id}
                  title={course.title}
                  provider={course.provider}
                  duration={course.duration}
                  level={course.level as "Beginner" | "Intermediate" | "Advanced"}
                  description={course.description || ""}
                  url={course.url || undefined}
                  enrolled={enrolledCourseIds.has(course.id)}
                  onEnroll={(courseId) => enrollMutation.mutate(courseId)}
                  isEnrolling={enrollMutation.isPending}
                />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
