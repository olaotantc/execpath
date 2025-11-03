import Navbar from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, Plus, Video, BookOpen } from "lucide-react";

export default function CalendarPage() {
  //todo: remove mock functionality
  const upcomingEvents = [
    {
      title: "Strategic Decision Making",
      date: "Mon, Nov 4",
      time: "9:00 AM - 10:00 AM",
      type: "Video Lesson",
      course: "Executive Leadership",
      color: "bg-chart-1"
    },
    {
      title: "Data Analytics Workshop",
      date: "Mon, Nov 4",
      time: "2:00 PM - 3:30 PM",
      type: "Interactive",
      course: "Data-Driven Decisions",
      color: "bg-chart-2"
    },
    {
      title: "Team Dynamics Case Study",
      date: "Wed, Nov 6",
      time: "10:00 AM - 11:00 AM",
      type: "Reading",
      course: "Team Leadership",
      color: "bg-chart-3"
    },
    {
      title: "Financial Analysis Practice",
      date: "Wed, Nov 6",
      time: "3:00 PM - 4:00 PM",
      type: "Exercise",
      course: "Financial Management",
      color: "bg-chart-4"
    },
    {
      title: "Leadership Workshop (Live)",
      date: "Fri, Nov 8",
      time: "10:00 AM - 11:30 AM",
      type: "Live Session",
      course: "Executive Leadership",
      color: "bg-chart-5"
    }
  ];

  const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const currentWeek = [4, 5, 6, 7, 8, 9, 10];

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
            <Button data-testid="button-schedule-block">
              <Plus className="h-4 w-4 mr-2" />
              Schedule Study Block
            </Button>
          </div>

          <div className="grid lg:grid-cols-[1fr_380px] gap-6">
            {/* Calendar View */}
            <div className="space-y-4">
              {/* Week Navigation */}
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold">November 2024</h2>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">Previous</Button>
                      <Button variant="outline" size="sm">Next</Button>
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
                            ${currentWeek[index] === 4 ? 'bg-primary text-primary-foreground' : 'hover-elevate active-elevate-2 cursor-pointer'}
                          `}
                        >
                          {currentWeek[index]}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Events List */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-semibold">Scheduled Events</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {upcomingEvents.map((event, index) => (
                      <div
                        key={index}
                        className="flex gap-4 p-4 rounded-lg border hover-elevate active-elevate-2 cursor-pointer"
                        data-testid={`event-${index}`}
                      >
                        <div className={`w-1 rounded-full ${event.color}`} />
                        <div className="flex-1">
                          <div className="flex items-start justify-between gap-4 mb-2">
                            <h3 className="text-sm font-medium">{event.title}</h3>
                            <Badge variant="outline" className="text-xs">
                              {event.type}
                            </Badge>
                          </div>
                          <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              <span>{event.date}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              <span>{event.time}</span>
                            </div>
                          </div>
                          <div className="text-xs text-muted-foreground mt-1">
                            {event.course}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar - Calendar Stats */}
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-semibold">This Week</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Total Study Time</span>
                    <span className="text-lg font-bold">8.5 hrs</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Scheduled Blocks</span>
                    <span className="text-lg font-bold">8</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Completed</span>
                    <span className="text-lg font-bold text-chart-2">3</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-semibold">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button variant="outline" className="w-full justify-start" data-testid="button-sync-calendar">
                    <Calendar className="h-4 w-4 mr-2" />
                    Sync Google Calendar
                  </Button>
                  <Button variant="outline" className="w-full justify-start" data-testid="button-auto-schedule">
                    <Clock className="h-4 w-4 mr-2" />
                    Auto-Schedule This Week
                  </Button>
                  <Button variant="outline" className="w-full justify-start" data-testid="button-adjust-preferences">
                    <Video className="h-4 w-4 mr-2" />
                    Adjust Preferences
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
