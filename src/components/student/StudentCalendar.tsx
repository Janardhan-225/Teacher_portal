import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Calendar as CalendarIcon,
  Clock,
  Video,
  MapPin,
  Users,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { format, startOfWeek, endOfWeek, eachDayOfInterval, isSameDay, addWeeks, subWeeks } from "date-fns";

export const StudentCalendar = () => {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [currentWeek, setCurrentWeek] = useState(new Date());
  const [view, setView] = useState<"month" | "week">("month");

  const sessions = [
    {
      id: 1,
      title: "Advanced Mathematics",
      teacher: "Dr. Sarah Chen",
      date: new Date(2024, 0, 15),
      startTime: "14:00",
      endTime: "15:00",
      mode: "Online",
      status: "Confirmed",
      avatar: "/placeholder.svg",
      subject: "Mathematics",
      location: "Zoom Meeting"
    },
    {
      id: 2,
      title: "Physics - Quantum Mechanics",
      teacher: "Prof. Michael Rodriguez",
      date: new Date(2024, 0, 16),
      startTime: "10:00",
      endTime: "11:30",
      mode: "In-person",
      status: "Confirmed",
      avatar: "/placeholder.svg",
      subject: "Physics",
      location: "Room 201, Science Building"
    },
    {
      id: 3,
      title: "Organic Chemistry",
      teacher: "Dr. Emily Watson",
      date: new Date(2024, 0, 17),
      startTime: "15:30",
      endTime: "16:30",
      mode: "Online",
      status: "Pending",
      avatar: "/placeholder.svg",
      subject: "Chemistry",
      location: "Google Meet"
    },
    {
      id: 4,
      title: "Biology Lab",
      teacher: "Dr. James Wilson",
      date: new Date(2024, 0, 18),
      startTime: "11:00",
      endTime: "12:30",
      mode: "In-person",
      status: "Confirmed",
      avatar: "/placeholder.svg",
      subject: "Biology",
      location: "Lab 105, Biology Building"
    }
  ];

  const weekDays = eachDayOfInterval({
    start: startOfWeek(currentWeek),
    end: endOfWeek(currentWeek)
  });

  const getSessionsForDate = (date: Date) => {
    return sessions.filter(session => isSameDay(session.date, date));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Confirmed":
        return "bg-green-500";
      case "Pending":
        return "bg-yellow-500";
      case "Cancelled":
        return "bg-red-500";
      default:
        return "bg-gray-500";
    }
  };

  const getModeIcon = (mode: string) => {
    return mode === "Online" ? Video : MapPin;
  };

  const renderSessionCard = (session: any) => (
    <Card key={session.id} className="mb-3 hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <div className={`w-1 h-full ${getStatusColor(session.status)} rounded-full`} />
          <Avatar className="h-10 w-10">
            <AvatarImage src={session.avatar} alt={session.teacher} />
            <AvatarFallback>{session.teacher.split(' ').map((n: string) => n[0]).join('')}</AvatarFallback>
          </Avatar>
          
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-sm">{session.title}</h4>
            <p className="text-sm text-muted-foreground">{session.teacher}</p>
            
            <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {session.startTime} - {session.endTime}
              </div>
              <div className="flex items-center gap-1">
                {React.createElement(getModeIcon(session.mode), { className: "h-3 w-3" })}
                {session.mode}
              </div>
            </div>
            
            <div className="flex items-center justify-between mt-2">
              <Badge 
                variant={session.status === "Confirmed" ? "default" : "secondary"}
                className="text-xs"
              >
                {session.status}
              </Badge>
              {session.status === "Confirmed" && (
                <Button size="sm" variant="outline" className="h-6 text-xs px-2">
                  Join
                </Button>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  const renderWeekView = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">
          Week of {format(startOfWeek(currentWeek), "MMM d, yyyy")}
        </h3>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => setCurrentWeek(subWeeks(currentWeek, 1))}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => setCurrentWeek(addWeeks(currentWeek, 1))}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-4">
        {weekDays.map((day) => {
          const daysSessions = getSessionsForDate(day);
          const isToday = isSameDay(day, new Date());
          
          return (
            <Card key={day.toISOString()} className={`min-h-[200px] ${isToday ? "ring-2 ring-primary" : ""}`}>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-center">
                  <div className={`${isToday ? "text-primary font-bold" : ""}`}>
                    {format(day, "EEE")}
                  </div>
                  <div className={`text-lg ${isToday ? "text-primary" : ""}`}>
                    {format(day, "d")}
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-2 space-y-1">
                {daysSessions.map((session) => (
                  <div 
                    key={session.id}
                    className="p-2 rounded text-xs bg-primary/10 border border-primary/20 hover:bg-primary/20 cursor-pointer transition-colors"
                  >
                    <div className="font-medium truncate">{session.title}</div>
                    <div className="text-muted-foreground truncate">{session.startTime}</div>
                  </div>
                ))}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );

  const renderMonthView = () => (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CalendarIcon className="h-5 w-5" />
            Calendar
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={setSelectedDate}
            className="rounded-md border"
            modifiers={{
              hasSession: sessions.map(s => s.date)
            }}
            modifiersStyles={{
              hasSession: { backgroundColor: "hsl(var(--primary))", color: "hsl(var(--primary-foreground))" }
            }}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>
            {selectedDate ? format(selectedDate, "MMMM d, yyyy") : "Select a date"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {selectedDate ? (
            <div className="space-y-3">
              {getSessionsForDate(selectedDate).length > 0 ? (
                getSessionsForDate(selectedDate).map(renderSessionCard)
              ) : (
                <div className="text-center py-8">
                  <CalendarIcon className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No sessions scheduled for this date</p>
                  <Button variant="outline" className="mt-4">
                    Book a Session
                  </Button>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-8">
              <CalendarIcon className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">Select a date to view sessions</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">My Calendar</h2>
          <p className="text-muted-foreground">View and manage your learning sessions</p>
        </div>
        <div className="flex gap-2">
          <Tabs value={view} onValueChange={(v) => setView(v as "month" | "week")}>
            <TabsList>
              <TabsTrigger value="month">Month</TabsTrigger>
              <TabsTrigger value="week">Week</TabsTrigger>
            </TabsList>
          </Tabs>
          <Button>Book Session</Button>
        </div>
      </div>

      {view === "month" ? renderMonthView() : renderWeekView()}

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Upcoming Sessions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {sessions
              .filter(session => session.date >= new Date())
              .sort((a, b) => a.date.getTime() - b.date.getTime())
              .slice(0, 3)
              .map(renderSessionCard)}
          </div>
          {sessions.filter(session => session.date >= new Date()).length > 3 && (
            <Button variant="outline" className="w-full mt-4">
              View All Sessions
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  );
};