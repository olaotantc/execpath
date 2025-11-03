import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Calendar, Clock, TrendingUp } from "lucide-react";
import heroImage from "@assets/generated_images/Executive_reviewing_calendar_workspace_a1adbdff.png";

export default function HeroSection() {
  //todo: remove mock functionality
  const mockCourses = [
    { title: "Strategic Leadership", progress: 65, time: "4h remaining" },
    { title: "Data-Driven Decision Making", progress: 30, time: "8h remaining" },
  ];

  return (
    <section className="w-full border-b overflow-hidden">
      <div 
        className="relative w-full"
        style={{
          background: `linear-gradient(180deg, rgba(2,8,23,0.03) 0%, rgba(2,8,23,0.00) 100%)`,
        }}
      >
        <div className="container mx-auto px-8 py-12 max-w-[1440px]">
          <div className="grid md:grid-cols-[56%_40%] gap-8 items-center max-h-[600px]">
            {/* Left: Calendar Preview */}
            <div className="space-y-6">
              <div className="space-y-4">
                <h1 className="text-[28px] leading-[36px] font-bold tracking-tight" data-testid="text-hero-title">
                  Executive Learning,<br />Calendar-Aware Scheduling
                </h1>
                <p className="text-base leading-6 text-muted-foreground max-w-[500px]" data-testid="text-hero-subtitle">
                  Curated courses matched to your goals, automatically scheduled around your busy calendar.
                </p>
              </div>
              
              <div className="flex gap-3 flex-wrap">
                <Button size="default" className="h-11" data-testid="button-get-started">
                  Get Started Free
                </Button>
                <Button variant="outline" size="default" className="h-11" data-testid="button-view-demo">
                  View Demo
                </Button>
              </div>

              {/* Calendar Preview Card */}
              <Card className="p-4 min-w-[340px]" data-testid="card-calendar-preview">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-base font-semibold flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-primary" />
                    This Week's Schedule
                  </h3>
                  <span className="text-xs text-muted-foreground">8 study blocks</span>
                </div>
                
                <div className="space-y-3">
                  {["Mon 9:00 AM", "Wed 2:00 PM", "Fri 10:00 AM"].map((time, i) => (
                    <div key={i} className="flex items-center gap-3 p-2 rounded-md bg-primary/5 border border-primary/10">
                      <Clock className="h-4 w-4 text-primary" />
                      <div className="flex-1">
                        <div className="text-sm font-medium">Study Block</div>
                        <div className="text-xs text-muted-foreground">{time}</div>
                      </div>
                      <div className="text-xs font-medium text-primary">60 min</div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Right: Recommended Path */}
            <div className="space-y-4">
              <Card className="p-4" data-testid="card-recommended-path">
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="h-4 w-4 text-primary" />
                  <h3 className="text-base font-semibold">Your Learning Path</h3>
                </div>
                
                <div className="space-y-4">
                  {mockCourses.map((course, i) => (
                    <div key={i} className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-sm font-medium">{course.title}</div>
                          <div className="text-xs text-muted-foreground">{course.time}</div>
                        </div>
                        <div className="text-xs font-medium text-primary">{course.progress}%</div>
                      </div>
                      <Progress value={course.progress} className="h-2" />
                    </div>
                  ))}
                  
                  <Button className="w-full mt-4" data-testid="button-add-to-calendar">
                    Add to Calendar
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
