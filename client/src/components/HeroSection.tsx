import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Calendar,
  Clock,
  TrendingUp,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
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
          `,
        }}
      />

      {/* Decorative elements */}
      <div className="absolute top-20 right-[10%] w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-[15%] w-96 h-96 bg-chart-3/5 rounded-full blur-3xl" />

      <div className="relative container mx-auto px-8 py-12 md:py-16 max-w-[1440px]">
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
                Executive Learning,{" "}
                <span className="text-primary">Automatically Scheduled</span>{" "}
                Around Your Life.
              </h1>
              <p
                className="text-lg leading-7 text-muted-foreground max-w-[540px]"
                data-testid="text-hero-subtitle"
              >
                AI matches you with the right courses, then finds time in your
                calendar to actually take them. No more abandoned learning
                goals.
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
                    <div className="text-xs text-muted-foreground">
                      {stat.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Visual showcase */}
          <div className="relative">
            {/* Background decorative gradient */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-gradient-to-br from-primary/10 to-chart-3/10 rounded-full blur-3xl opacity-60" />

            <div className="grid grid-cols-2 gap-4">
              {/* Top Left - Hero Image */}
              <Card className="col-span-2 overflow-hidden shadow-xl border-2">
                <img
                  src={heroImage}
                  alt="Executive workspace"
                  className="w-full h-48 object-cover"
                />
              </Card>

              {/* Bottom Left - Calendar Card */}
              <Card
                className="p-4 shadow-lg"
                data-testid="card-calendar-preview"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-primary" />
                      This Week
                    </h3>
                  </div>

                  <div className="space-y-2">
                    {["Mon 9:00", "Wed 2:00"].map((time, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 p-2 rounded-md bg-primary/5"
                      >
                        <div className="w-1 h-8 rounded-full bg-primary" />
                        <div className="flex-1">
                          <div className="text-xs font-medium">Study</div>
                          <div className="text-xs text-muted-foreground">
                            {time}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>

              {/* Bottom Right - Stats Card */}
              <Card className="p-4 shadow-lg">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-chart-2/10 flex items-center justify-center">
                      <TrendingUp className="h-4 w-4 text-chart-2" />
                    </div>
                    <div>
                      <div className="text-lg font-bold">94%</div>
                      <div className="text-xs text-muted-foreground">
                        Complete
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    <span>8.5 hrs/week</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
