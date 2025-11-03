import Navbar from "@/components/Navbar";
import DashboardStats from "@/components/DashboardStats";
import GoalCard from "@/components/GoalCard";
import UpcomingStudyBlocks from "@/components/UpcomingStudyBlocks";
import RecommendationsPanel from "@/components/RecommendationsPanel";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function Dashboard() {
  //todo: remove mock functionality
  const activeGoals = [
    {
      title: "Master Executive Leadership",
      description:
        "Develop strategic thinking, team management, and decision-making skills",
      progress: 65,
      deadline: "Dec 31, 2024",
      milestones: 8,
      completedMilestones: 5,
      status: "active" as const,
    },
    {
      title: "Data-Driven Decision Making",
      description:
        "Learn to leverage analytics and data science for business strategy",
      progress: 30,
      deadline: "Jan 15, 2025",
      milestones: 6,
      completedMilestones: 2,
      status: "active" as const,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 bg-background">
        <div className="container mx-auto px-4 py-8 max-w-[1440px]">
          {/* Desktop: 3-column layout, Tablet: 2-column, Mobile: 1-column */}
          <div className="grid lg:grid-cols-[1fr_340px] gap-6">
            {/* Main Content */}
            <div className="space-y-6">
              {/* Page Header */}
              <div className="flex items-center justify-between">
                <div>
                  <h1
                    className="text-[28px] leading-[36px] font-bold mb-2"
                    data-testid="text-dashboard-title"
                  >
                    Welcome back!
                  </h1>
                  <p className="text-base text-muted-foreground">
                    Track your progress and continue your learning journey
                  </p>
                </div>
                <Button data-testid="button-new-goal">
                  <Plus className="h-4 w-4 mr-2" />
                  New Goal
                </Button>
              </div>

              {/* Stats Cards */}
              <DashboardStats />

              {/* Active Goals */}
              <div>
                <h2 className="text-[18px] leading-[26px] font-semibold mb-4">
                  Active Goals
                </h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {activeGoals.map((goal, index) => (
                    <GoalCard key={index} {...goal} />
                  ))}
                </div>
              </div>

              {/* Upcoming Study Blocks */}
              <UpcomingStudyBlocks />
            </div>

            {/* Right Sidebar - Recommendations */}
            <div className="lg:sticky lg:top-20 lg:self-start">
              <RecommendationsPanel />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
