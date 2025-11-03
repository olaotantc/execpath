import { Card, CardContent } from "@/components/ui/card";
import { Target, Calendar, Sparkles, TrendingUp, Clock, Users } from "lucide-react";

export default function FeatureHighlights() {
  const features = [
    {
      icon: Target,
      title: "Goal-Driven Learning",
      description: "Define high-level goals and break them into measurable milestones with AI-powered course recommendations."
    },
    {
      icon: Calendar,
      title: "Smart Scheduling",
      description: "Automatic calendar integration finds optimal study blocks based on your availability and preferences."
    },
    {
      icon: Sparkles,
      title: "AI-Powered Matching",
      description: "Get personalized course recommendations from curated providers matched to your skill gaps."
    },
    {
      icon: TrendingUp,
      title: "Progress Tracking",
      description: "Visual dashboards show completion rates, study hours, and progress toward your next milestone."
    },
    {
      icon: Clock,
      title: "Time-Aware Nudges",
      description: "Context-aware reminders respect your schedule with quiet hours and adaptive notification frequency."
    },
    {
      icon: Users,
      title: "Enterprise Ready",
      description: "Team cohort management, progress reporting, and SSO integration for organizational learning."
    }
  ];

  return (
    <section className="w-full py-20 px-4">
      <div className="container mx-auto max-w-[1440px]">
        <div className="text-center mb-12">
          <h2 className="text-[22px] leading-[30px] font-semibold mb-3" data-testid="text-features-title">
            Everything You Need to Succeed
          </h2>
          <p className="text-base text-muted-foreground max-w-[600px] mx-auto">
            Built specifically for executives with limited time and high expectations
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="hover-elevate transition-all duration-200" data-testid={`card-feature-${index}`}>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1 space-y-2">
                      <h3 className="text-base font-semibold">{feature.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
