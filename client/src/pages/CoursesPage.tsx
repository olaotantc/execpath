import Navbar from "@/components/Navbar";
import CourseCard from "@/components/CourseCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Filter } from "lucide-react";
import { useState } from "react";

export default function CoursesPage() {
  const [searchQuery, setSearchQuery] = useState("");

  //todo: remove mock functionality
  const courses = [
    {
      title: "Strategic Leadership in Modern Organizations",
      provider: "Harvard Business School",
      duration: "6 weeks",
      level: "Advanced" as const,
      description: "Learn to navigate complex organizational challenges and drive strategic change in dynamic business environments.",
      enrolled: false
    },
    {
      title: "Data Analytics for Executives",
      provider: "MIT Sloan",
      duration: "4 weeks",
      level: "Intermediate" as const,
      description: "Master data-driven decision making with practical analytics frameworks tailored for business leaders.",
      enrolled: true
    },
    {
      title: "Effective Communication Skills",
      provider: "Stanford Online",
      duration: "3 weeks",
      level: "Beginner" as const,
      description: "Enhance your presentation, negotiation, and interpersonal communication abilities.",
      enrolled: false
    },
    {
      title: "Innovation and Entrepreneurship",
      provider: "Wharton",
      duration: "8 weeks",
      level: "Advanced" as const,
      description: "Develop frameworks for identifying opportunities and driving innovation within organizations.",
      enrolled: false
    },
    {
      title: "Financial Management Essentials",
      provider: "Coursera",
      duration: "5 weeks",
      level: "Intermediate" as const,
      description: "Understand financial statements, budgeting, and investment analysis for strategic planning.",
      enrolled: false
    },
    {
      title: "Team Leadership & Development",
      provider: "LinkedIn Learning",
      duration: "4 weeks",
      level: "Intermediate" as const,
      description: "Build high-performing teams through effective coaching, motivation, and conflict resolution.",
      enrolled: true
    }
  ];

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

          {/* Course Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course, index) => (
              <CourseCard key={index} {...course} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
