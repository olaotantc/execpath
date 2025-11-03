import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Video } from "lucide-react";

export default function UpcomingStudyBlocks() {
  //todo: remove mock functionality
  const studyBlocks = [
    {
      title: "Strategic Decision Making",
      date: "Mon, Nov 4",
      time: "9:00 AM - 10:00 AM",
      type: "Video Lesson",
      provider: "Harvard Business"
    },
    {
      title: "Data Analytics Fundamentals",
      date: "Wed, Nov 6",
      time: "2:00 PM - 3:30 PM",
      type: "Interactive Course",
      provider: "Coursera"
    },
    {
      title: "Leadership Workshop",
      date: "Fri, Nov 8",
      time: "10:00 AM - 11:00 AM",
      type: "Live Session",
      provider: "LinkedIn Learning"
    }
  ];

  return (
    <Card data-testid="card-study-blocks">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <CardTitle className="text-lg font-semibold">Upcoming Study Blocks</CardTitle>
        <Button variant="ghost" size="sm" data-testid="button-view-all">
          View All
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {studyBlocks.map((block, index) => (
            <div
              key={index}
              className="flex items-start gap-4 p-3 rounded-lg border hover-elevate active-elevate-2 cursor-pointer"
              data-testid={`study-block-${index}`}
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center">
                <Video className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-medium mb-1">{block.title}</h4>
                <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    <span>{block.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    <span>{block.time}</span>
                  </div>
                </div>
                <div className="text-xs text-muted-foreground mt-1">{block.provider}</div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
