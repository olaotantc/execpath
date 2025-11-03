import Navbar from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, Plus, Trash2, CheckCircle2, Circle } from "lucide-react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useLocation } from "wouter";
import { useState } from "react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { StudyBlock } from "@shared/schema";
import { format, startOfWeek, addDays, addWeeks, subWeeks } from "date-fns";
import { useToast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function CalendarPage() {
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [currentWeekStart, setCurrentWeekStart] = useState(startOfWeek(new Date(), { weekStartsOn: 1 }));
  const [dialogOpen, setDialogOpen] = useState(false);
  const [newBlock, setNewBlock] = useState({
    title: "",
    startTime: "",
    endTime: "",
  });

  const { data: studyBlocks = [], isLoading } = useQuery<StudyBlock[]>({
    queryKey: ["/api/study-blocks", currentWeekStart.toISOString()],
    enabled: isAuthenticated,
    queryFn: async () => {
      const start = currentWeekStart;
      const end = addDays(currentWeekStart, 7);
      const res = await fetch(
        `/api/study-blocks?start=${start.toISOString()}&end=${end.toISOString()}`,
        { credentials: "include" }
      );
      if (!res.ok) throw new Error("Failed to fetch study blocks");
      return res.json();
    },
  });

  const createBlockMutation = useMutation({
    mutationFn: async (data: { title: string; startTime: Date; endTime: Date }) => {
      await apiRequest("POST", "/api/study-blocks", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/study-blocks"], exact: false });
      toast({ title: "Study block created successfully" });
      setDialogOpen(false);
      setNewBlock({ title: "", startTime: "", endTime: "" });
    },
    onError: () => {
      toast({ title: "Failed to create study block", variant: "destructive" });
    },
  });

  const toggleBlockMutation = useMutation({
    mutationFn: async (id: number) => {
      await apiRequest("POST", `/api/study-blocks/${id}/toggle`, undefined);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/study-blocks"], exact: false });
      toast({ title: "Study block updated" });
    },
    onError: () => {
      toast({ title: "Failed to update study block", variant: "destructive" });
    },
  });

  const deleteBlockMutation = useMutation({
    mutationFn: async (id: number) => {
      await apiRequest("DELETE", `/api/study-blocks/${id}`, undefined);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/study-blocks"], exact: false });
      toast({ title: "Study block deleted" });
    },
    onError: () => {
      toast({ title: "Failed to delete study block", variant: "destructive" });
    },
  });

  if (authLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 bg-background flex items-center justify-center">
          <p className="text-muted-foreground">Loading...</p>
        </main>
      </div>
    );
  }

  if (!isAuthenticated) {
    setLocation("/");
    return null;
  }

  const handleCreateBlock = () => {
    if (!newBlock.title || !newBlock.startTime || !newBlock.endTime) {
      toast({ title: "Please fill all fields", variant: "destructive" });
      return;
    }

    createBlockMutation.mutate({
      title: newBlock.title,
      startTime: new Date(newBlock.startTime),
      endTime: new Date(newBlock.endTime),
    });
  };

  const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const currentWeek = Array.from({ length: 7 }, (_, i) => addDays(currentWeekStart, i));

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 bg-background">
        <div className="container mx-auto px-4 py-8 max-w-[1440px]">
          {/* Page Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-[28px] leading-[36px] font-bold mb-2" data-testid="text-calendar-title">
                Learning Calendar
              </h1>
              <p className="text-base text-muted-foreground">
                Your scheduled study blocks and upcoming sessions
              </p>
            </div>
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button data-testid="button-schedule-block">
                  <Plus className="h-4 w-4 mr-2" />
                  Schedule Study Block
                </Button>
              </DialogTrigger>
              <DialogContent data-testid="dialog-create-study-block">
                <DialogHeader>
                  <DialogTitle>Schedule New Study Block</DialogTitle>
                  <DialogDescription>
                    Add a dedicated time block for learning
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Title</Label>
                    <Input
                      id="title"
                      placeholder="e.g., Strategic Leadership Review"
                      value={newBlock.title}
                      onChange={(e) => setNewBlock({ ...newBlock, title: e.target.value })}
                      data-testid="input-block-title"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="startTime">Start Time</Label>
                    <Input
                      id="startTime"
                      type="datetime-local"
                      value={newBlock.startTime}
                      onChange={(e) => setNewBlock({ ...newBlock, startTime: e.target.value })}
                      data-testid="input-block-start"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="endTime">End Time</Label>
                    <Input
                      id="endTime"
                      type="datetime-local"
                      value={newBlock.endTime}
                      onChange={(e) => setNewBlock({ ...newBlock, endTime: e.target.value })}
                      data-testid="input-block-end"
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleCreateBlock} data-testid="button-confirm-create-block">
                    Schedule
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid lg:grid-cols-[1fr_380px] gap-6">
            {/* Calendar View */}
            <div className="space-y-4">
              {/* Week Navigation */}
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold">
                      {format(currentWeekStart, "MMMM yyyy")}
                    </h2>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentWeekStart(subWeeks(currentWeekStart, 1))}
                      >
                        Previous
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentWeekStart(addWeeks(currentWeekStart, 1))}
                      >
                        Next
                      </Button>
                    </div>
                  </div>

                  {/* Week Days */}
                  <div className="grid grid-cols-7 gap-2">
                    {weekDays.map((day, index) => (
                      <div key={day} className="text-center">
                        <div className="text-xs text-muted-foreground mb-2">{day}</div>
                        <div
                          className={`
                            w-full aspect-square rounded-md flex items-center justify-center text-sm font-medium
                            ${format(currentWeek[index], "yyyy-MM-dd") === format(new Date(), "yyyy-MM-dd")
                              ? "bg-primary text-primary-foreground"
                              : "hover-elevate active-elevate-2 cursor-pointer"
                            }
                          `}
                        >
                          {format(currentWeek[index], "d")}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Study Blocks List */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-semibold">Scheduled Study Blocks</CardTitle>
                </CardHeader>
                <CardContent>
                  {isLoading ? (
                    <div className="text-center py-8">
                      <p className="text-muted-foreground">Loading study blocks...</p>
                    </div>
                  ) : studyBlocks.length === 0 ? (
                    <div className="text-center py-8">
                      <p className="text-muted-foreground">No study blocks scheduled for this week</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {studyBlocks.map((block) => (
                        <div
                          key={block.id}
                          className="flex gap-4 p-4 rounded-lg border hover-elevate active-elevate-2"
                          data-testid={`study-block-${block.id}`}
                        >
                          <div className="flex-1">
                            <div className="flex items-start justify-between gap-4 mb-2">
                              <h3 className="text-sm font-medium">{block.title}</h3>
                              <div className="flex gap-2">
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => toggleBlockMutation.mutate(block.id)}
                                  data-testid={`button-toggle-block-${block.id}`}
                                >
                                  {block.completed ? (
                                    <CheckCircle2 className="h-4 w-4 text-chart-2" />
                                  ) : (
                                    <Circle className="h-4 w-4" />
                                  )}
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => deleteBlockMutation.mutate(block.id)}
                                  data-testid={`button-delete-block-${block.id}`}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                            <div className="flex items-center gap-4 text-xs text-muted-foreground">
                              <div className="flex items-center gap-1">
                                <Calendar className="h-3 w-3" />
                                <span>{format(new Date(block.startTime), "EEE, MMM d")}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                <span>
                                  {format(new Date(block.startTime), "h:mm a")} -{" "}
                                  {format(new Date(block.endTime), "h:mm a")}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Sidebar - Quick Stats */}
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-semibold">This Week</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Total Blocks</span>
                      <span className="text-lg font-semibold">{studyBlocks.length}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Completed</span>
                      <span className="text-lg font-semibold">
                        {studyBlocks.filter((b) => b.completed).length}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Remaining</span>
                      <span className="text-lg font-semibold">
                        {studyBlocks.filter((b) => !b.completed).length}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
