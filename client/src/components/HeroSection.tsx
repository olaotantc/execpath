import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, TrendingUp, CheckCircle2, Sparkles } from "lucide-react";
import heroImage from "@assets/generated_images/Executive_reviewing_calendar_workspace_a1adbdff.png";

export default function HeroSection() {
  //todo: remove mock functionality
  const stats = [
    { label: "Active Learners", value: "5,000+" },
    { label: "Course Hours", value: "50K+" },
    { label: "Success Rate", value: "94%" },
  ];

  return (
    <section className="relative w-full overflow-hidden border-b">
      {/* Background with gradient */}
      <div 
        className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-chart-2/5"
        style={{
          backgroundImage: `
            radial-gradient(circle at 20% 50%, hsl(var(--primary) / 0.08) 0%, transparent 50%),
            radial-gradient(circle at 80% 80%, hsl(var(--chart-2) / 0.06) 0%, transparent 50%)
          `
        }}
      />
      
      {/* Decorative elements */}
      <div className="absolute top-20 right-[10%] w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-[15%] w-96 h-96 bg-chart-3/5 rounded-full blur-3xl" />

      <div className="relative container mx-auto px-8 py-16 md:py-24 max-w-[1440px]">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Content */}
          <div className="space-y-8 lg:pr-8">
            {/* Overline badge */}
            <Badge className="bg-primary/10 text-primary border-primary/20 border px-4 py-1.5 text-xs font-medium">
              <Sparkles className="h-3 w-3 mr-1.5" />
              Executive Coaching Platform
            </Badge>

            {/* Headline */}
            <div className="space-y-4">
              <h1 
                className="text-[36px] md:text-[40px] leading-[44px] md:leading-[48px] font-bold tracking-tight"
                data-testid="text-hero-title"
              >
                Learn Smarter, Not Harder.{" "}
                <span className="text-primary">Calendar-First</span> Executive Development.
              </h1>
              <p className="text-lg leading-7 text-muted-foreground max-w-[540px]" data-testid="text-hero-subtitle">
                AI-powered course recommendations meet automatic scheduling. 
                Your learning goals, seamlessly integrated into your busy calendar.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <Button 
                size="default" 
                className="h-12 px-8 text-base font-medium shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all"
                data-testid="button-get-started"
              >
                Get Started Free
              </Button>
              <Button 
                variant="outline" 
                size="default" 
                className="h-12 px-8 text-base font-medium backdrop-blur-sm"
                data-testid="button-view-demo"
              >
                Watch Demo
              </Button>
            </div>

            {/* Stats pills */}
            <div className="flex flex-wrap gap-6 pt-4">
              {stats.map((stat, i) => (
                <div key={i} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-chart-2" />
                  <div>
                    <div className="text-sm font-bold">{stat.value}</div>
                    <div className="text-xs text-muted-foreground">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Visual showcase with image */}
          <div className="relative lg:h-[600px] flex items-center justify-center">
            {/* Glassmorphic card container */}
            <div className="relative w-full max-w-[500px]">
              {/* Main hero image card with angle */}
              <Card 
                className="relative overflow-hidden shadow-2xl border-2 transform lg:rotate-2 hover:rotate-0 transition-transform duration-500"
                style={{
                  background: `linear-gradient(180deg, rgba(2,8,23,0.02) 0%, rgba(2,8,23,0.00) 100%)`
                }}
              >
                <img 
                  src={heroImage} 
                  alt="Executive reviewing calendar" 
                  className="w-full h-auto object-cover"
                />
                
                {/* Overlay gradient for better contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                
                {/* Floating calendar preview card */}
                <div className="absolute bottom-6 left-6 right-6">
                  <Card className="backdrop-blur-md bg-background/95 shadow-xl border-2" data-testid="card-calendar-preview">
                    <div className="p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-semibold flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-primary" />
                          This Week
                        </h3>
                        <Badge className="bg-primary/10 text-primary border-primary/20 border text-xs">
                          8 blocks
                        </Badge>
                      </div>
                      
                      <div className="space-y-2">
                        {["Mon 9:00 AM", "Wed 2:00 PM"].map((time, i) => (
                          <div key={i} className="flex items-center gap-2 p-2 rounded-md bg-primary/5">
                            <div className="w-1 h-8 rounded-full bg-primary" />
                            <div className="flex-1">
                              <div className="text-xs font-medium">Study Block</div>
                              <div className="text-xs text-muted-foreground">{time}</div>
                            </div>
                            <Clock className="h-3 w-3 text-muted-foreground" />
                          </div>
                        ))}
                      </div>
                    </div>
                  </Card>
                </div>
              </Card>

              {/* Floating stats card - top right */}
              <Card className="absolute -top-6 -right-6 p-4 shadow-xl backdrop-blur-sm bg-background/95 border-2 hidden lg:block">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-chart-2/10 flex items-center justify-center">
                    <TrendingUp className="h-5 w-5 text-chart-2" />
                  </div>
                  <div>
                    <div className="text-lg font-bold">94%</div>
                    <div className="text-xs text-muted-foreground">Complete Rate</div>
                  </div>
                </div>
              </Card>

              {/* Decorative gradient blob */}
              <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-br from-primary/10 to-chart-3/10 rounded-full blur-3xl opacity-60" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
