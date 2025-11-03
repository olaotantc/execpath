import Navbar from "@/components/Navbar";
import DashboardStats from "@/components/DashboardStats";
import GoalCard from "@/components/GoalCard";
import UpcomingStudyBlocks from "@/components/UpcomingStudyBlocks";
import RecommendationsPanel from "@/components/RecommendationsPanel";
import CreateGoalDialog from "@/components/CreateGoalDialog";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { isUnauthorizedError } from "@/lib/authUtils";
import { useLocation } from "wouter";
import type { Goal } from "@shared/schema";
import { format } from "date-fns";

export default function Dashboard() {
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const [, setLocation] = useLocation();

  const { data: goals = [], isLoading: goalsLoading } = useQuery<Goal[]>({
    queryKey: ["/api/goals"],
    enabled: isAuthenticated,
    retry: (failureCount, error) => {
      if (isUnauthorizedError(error as Error)) {
        return false;
      }
      return failureCount < 3;
    },
  });

  if (authLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 bg-background flex items-center justify-center">
          <div className="text-center">
            <p className="text-muted-foreground">Loading...</p>
          </div>
        </main>
      </div>
    );
  }

  if (!isAuthenticated) {
    setLocation("/");
    return null;
  }

  const activeGoals = goals
    .filter((goal) => goal.status === "active")
    .map((goal) => ({
      ...goal,
      deadline: goal.deadline ? format(new Date(goal.deadline), "MMM dd, yyyy") : "No deadline",
      milestones: 0,
      completedMilestones: 0,
      status: goal.status as "active" | "completed" | "paused",
    }));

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
                <CreateGoalDialog />
              </div>

              {/* Stats Cards */}
              <DashboardStats />

              {/* Active Goals */}
              <div>
                <h2 className="text-[18px] leading-[26px] font-semibold mb-4">
                  Active Goals
                </h2>
                {goalsLoading ? (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground">Loading goals...</p>
                  </div>
                ) : activeGoals.length === 0 ? (
                  <div className="text-center py-12 border border-dashed rounded-md">
                    <p className="text-muted-foreground mb-4">No active goals yet</p>
                    <CreateGoalDialog trigger={
                      <button className="text-primary hover-elevate active-elevate-2 px-4 py-2 rounded-md">
                        Create your first goal
                      </button>
                    } />
                  </div>
                ) : (
                  <div className="grid md:grid-cols-2 gap-4">
                    {activeGoals.map((goal) => (
                      <GoalCard key={goal.id} {...goal} />
                    ))}
                  </div>
                )}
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
