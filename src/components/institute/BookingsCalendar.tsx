import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Calendar as CalendarIcon, 
  Clock, 
  Users, 
  MapPin,
  Video,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

export const BookingsCalendar = () => {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());

  const todaysSessions = [
    {
      id: 1,
      title: "Advanced Mathematics",
      teacher: "Dr. Sarah Johnson",
      time: "09:00 - 10:30",
      students: 25,
      mode: "Online",
      status: "Confirmed"
    },
    {
      id: 2,
      title: "Physics Lab",
      teacher: "Prof. Michael Chen",
      time: "11:00 - 12:30",
      students: 18,
      mode: "On-site",
      status: "Confirmed"
    },
    {
      id: 3,
      title: "Chemistry Basics",
      teacher: "Ms. Emily Rodriguez",
      time: "14:00 - 15:30",
      students: 22,
      mode: "Hybrid",
      status: "Pending"
    },
    {
      id: 4,
      title: "Biology Workshop",
      teacher: "Dr. James Wilson",
      time: "16:00 - 17:30",
      students: 15,
      mode: "Online",
      status: "Confirmed"
    }
  ];

  const upcomingBookings = [
    {
      id: 1,
      title: "Calculus Review Session",
      teacher: "Dr. Sarah Johnson",
      date: "Tomorrow",
      time: "10:00 AM",
      students: 20,
      mode: "Online"
    },
    {
      id: 2,
      title: "Physics Exam Prep",
      teacher: "Prof. Michael Chen",
      date: "Jan 25",
      time: "2:00 PM",
      students: 30,
      mode: "On-site"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Confirmed": return "default";
      case "Pending": return "secondary";
      case "Cancelled": return "destructive";
      default: return "default";
    }
  };

  const getModeIcon = (mode: string) => {
    switch (mode) {
      case "Online": return <Video className="h-4 w-4" />;
      case "On-site": return <MapPin className="h-4 w-4" />;
      case "Hybrid": return <Calendar className="h-4 w-4" />;
      default: return <Calendar className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Bookings & Schedule</h1>
          <p className="text-muted-foreground">Manage sessions and appointments</p>
        </div>
        <Button>Schedule Session</Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <Card className="lg:col-span-1">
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
            />
          </CardContent>
        </Card>

        {/* Today's Schedule */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Today's Schedule
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <span className="text-sm font-medium">Today</span>
                <Button variant="outline" size="sm">
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {todaysSessions.map((session) => (
              <div key={session.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="h-2 w-2 bg-primary rounded-full" />
                  <div>
                    <h4 className="font-medium text-foreground">{session.title}</h4>
                    <p className="text-sm text-muted-foreground">{session.teacher}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="text-sm text-muted-foreground">{session.time}</div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="h-4 w-4" />
                    {session.students}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    {getModeIcon(session.mode)}
                    {session.mode}
                  </div>
                  <Badge variant={getStatusColor(session.status)}>
                    {session.status}
                  </Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Upcoming Bookings */}
      <Tabs defaultValue="upcoming" className="w-full">
        <TabsList>
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
          <TabsTrigger value="pending">Pending Approval</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {upcomingBookings.map((booking) => (
              <Card key={booking.id}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-medium text-foreground">{booking.title}</h4>
                      <p className="text-sm text-muted-foreground">{booking.teacher}</p>
                      <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                        <span>{booking.date} at {booking.time}</span>
                        <div className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          {booking.students}
                        </div>
                        <div className="flex items-center gap-1">
                          {getModeIcon(booking.mode)}
                          {booking.mode}
                        </div>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      Reschedule
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="pending">
          <div className="text-center py-8 text-muted-foreground">
            No pending bookings at the moment
          </div>
        </TabsContent>

        <TabsContent value="completed">
          <div className="text-center py-8 text-muted-foreground">
            Completed sessions will appear here
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};