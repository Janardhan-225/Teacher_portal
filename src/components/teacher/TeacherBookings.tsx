import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Monitor,
  Play,
  CheckCircle,
  X,
  RotateCcw,
  Star,
  MessageSquare
} from "lucide-react";

export const TeacherBookings = () => {
  const [activeTab, setActiveTab] = useState("upcoming");

  const upcomingBookings = [
    {
      id: 1,
      student: "John Doe",
      subject: "Mathematics",
      date: "Today",
      time: "10:00 AM - 11:00 AM",
      mode: "Online",
      status: "confirmed",
      avatar: "/placeholder.svg",
      institute: "Central High School",
      sessionType: "Regular Class"
    },
    {
      id: 2,
      student: "Jane Smith",
      subject: "Physics",
      date: "Tomorrow",
      time: "2:00 PM - 3:00 PM",
      mode: "Offline",
      location: "Room 201, Science Block",
      status: "confirmed",
      avatar: "/placeholder.svg",
      institute: "Springfield Academy",
      sessionType: "Lab Session"
    },
    {
      id: 3,
      student: "Mike Johnson",
      subject: "Chemistry",
      date: "Feb 15",
      time: "4:00 PM - 5:00 PM",
      mode: "Online",
      status: "pending",
      avatar: "/placeholder.svg",
      institute: "Tech Institute",
      sessionType: "Tutoring"
    }
  ];

  const pastBookings = [
    {
      id: 4,
      student: "Sarah Wilson",
      subject: "Mathematics",
      date: "Yesterday",
      time: "10:00 AM - 11:00 AM",
      mode: "Online",
      status: "completed",
      avatar: "/placeholder.svg",
      institute: "Central High School",
      rating: 5,
      sessionType: "Regular Class"
    },
    {
      id: 5,
      student: "David Brown",
      subject: "Physics",
      date: "Feb 10",
      time: "3:00 PM - 4:00 PM",
      mode: "Offline",
      location: "Room 301, Science Block",
      status: "completed",
      avatar: "/placeholder.svg",
      institute: "Springfield Academy",
      rating: 4,
      sessionType: "Lab Session"
    }
  ];

  const BookingCard = ({ booking, isPast = false }: { booking: any; isPast?: boolean }) => (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-4 flex-1">
            <Avatar className="h-12 w-12">
              <AvatarImage src={booking.avatar} alt={booking.student} />
              <AvatarFallback>{booking.student.split(' ').map((n: string) => n[0]).join('')}</AvatarFallback>
            </Avatar>
            
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <h3 className="font-semibold text-foreground">{booking.student}</h3>
                <Badge variant={booking.status === "confirmed" ? "default" : 
                               booking.status === "pending" ? "secondary" : "outline"}>
                  {booking.status}
                </Badge>
              </div>
              
              <p className="text-sm text-muted-foreground mb-1">{booking.institute}</p>
              <p className="font-medium text-foreground mb-2">{booking.subject} - {booking.sessionType}</p>
              
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {booking.date}
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {booking.time}
                </div>
                <div className="flex items-center gap-1">
                  {booking.mode === "Online" ? (
                    <Monitor className="h-4 w-4" />
                  ) : (
                    <MapPin className="h-4 w-4" />
                  )}
                  {booking.mode === "Online" ? "Online Session" : booking.location}
                </div>
              </div>
              
              {isPast && booking.rating && (
                <div className="flex items-center gap-1 mt-2">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium">{booking.rating}.0</span>
                  <span className="text-sm text-muted-foreground ml-1">rating received</span>
                </div>
              )}
            </div>
          </div>
          
          <div className="flex flex-col gap-2 ml-4">
            {!isPast ? (
              <>
                {booking.mode === "Online" && booking.status === "confirmed" && (
                  <Button size="sm" className="gap-1">
                    <Play className="h-3 w-3" />
                    Join Session
                  </Button>
                )}
                <Button size="sm" variant="outline" className="gap-1">
                  <MessageSquare className="h-3 w-3" />
                  Message
                </Button>
                {booking.status === "confirmed" && (
                  <>
                    <Button size="sm" variant="outline" className="gap-1">
                      <RotateCcw className="h-3 w-3" />
                      Reschedule
                    </Button>
                    <Button size="sm" variant="outline" className="gap-1 text-destructive">
                      <X className="h-3 w-3" />
                      Cancel
                    </Button>
                  </>
                )}
                {booking.status === "pending" && (
                  <>
                    <Button size="sm" variant="outline" className="gap-1">
                      <CheckCircle className="h-3 w-3" />
                      Accept
                    </Button>
                    <Button size="sm" variant="outline" className="gap-1 text-destructive">
                      <X className="h-3 w-3" />
                      Decline
                    </Button>
                  </>
                )}
              </>
            ) : (
              <Button size="sm" variant="outline" className="gap-1">
                <MessageSquare className="h-3 w-3" />
                Contact Student
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">My Bookings</h1>
          <p className="text-muted-foreground">Manage your teaching sessions and bookings.</p>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="upcoming">Upcoming Sessions</TabsTrigger>
          <TabsTrigger value="past">Past Sessions</TabsTrigger>
        </TabsList>
        
        <TabsContent value="upcoming" className="space-y-4">
          {upcomingBookings.map((booking) => (
            <BookingCard key={booking.id} booking={booking} />
          ))}
        </TabsContent>
        
        <TabsContent value="past" className="space-y-4">
          {pastBookings.map((booking) => (
            <BookingCard key={booking.id} booking={booking} isPast />
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
};