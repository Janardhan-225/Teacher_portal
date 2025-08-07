import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { 
  Search,
  Calendar,
  Clock,
  MapPin,
  Video,
  MoreVertical,
  Star,
  MessageSquare
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";

export const StudentBookings = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const { toast } = useToast();

  const upcomingBookings = [
    {
      id: 1,
      subject: "Advanced Mathematics",
      teacher: "Dr. Sarah Chen",
      date: "2024-01-15",
      time: "2:00 PM",
      duration: "1 hour",
      mode: "Online",
      status: "Confirmed",
      price: "$50",
      avatar: "/placeholder.svg",
      location: "Zoom Meeting"
    },
    {
      id: 2,
      subject: "Physics - Quantum Mechanics",
      teacher: "Prof. Michael Rodriguez",
      date: "2024-01-16",
      time: "10:00 AM",
      duration: "1.5 hours",
      mode: "In-person",
      status: "Confirmed",
      price: "$75",
      avatar: "/placeholder.svg",
      location: "Room 201, Science Building"
    },
    {
      id: 3,
      subject: "Organic Chemistry",
      teacher: "Dr. Emily Watson",
      date: "2024-01-17",
      time: "3:30 PM",
      duration: "1 hour",
      mode: "Online",
      status: "Pending",
      price: "$60",
      avatar: "/placeholder.svg",
      location: "Google Meet"
    }
  ];

  const pastBookings = [
    {
      id: 4,
      subject: "Calculus",
      teacher: "Dr. Sarah Chen",
      date: "2024-01-10",
      time: "2:00 PM",
      duration: "1 hour",
      mode: "Online",
      status: "Completed",
      price: "$50",
      avatar: "/placeholder.svg",
      rating: 5,
      reviewed: true
    },
    {
      id: 5,
      subject: "Biology",
      teacher: "Dr. James Wilson",
      date: "2024-01-08",
      time: "11:00 AM",
      duration: "1 hour",
      mode: "In-person",
      status: "Completed",
      price: "$45",
      avatar: "/placeholder.svg",
      rating: 0,
      reviewed: false
    }
  ];

  const handleJoinSession = (booking: any) => {
    toast({
      title: "Joining Session",
      description: `Opening ${booking.mode === "Online" ? "online meeting" : "location details"} for ${booking.subject}`,
    });
  };

  const handleReschedule = (booking: any) => {
    toast({
      title: "Reschedule Request",
      description: "Reschedule request sent to teacher",
    });
  };

  const handleCancel = (booking: any) => {
    toast({
      title: "Session Cancelled",
      description: "Session has been cancelled successfully",
      variant: "destructive",
    });
  };

  const handleLeaveReview = (booking: any) => {
    toast({
      title: "Review Submitted",
      description: "Thank you for your feedback!",
    });
  };

  const renderBookingCard = (booking: any, isPast = false) => (
    <Card key={booking.id} className="hover:shadow-lg transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-4 flex-1">
            <Avatar className="h-12 w-12">
              <AvatarImage src={booking.avatar} alt={booking.teacher} />
              <AvatarFallback>{booking.teacher.split(' ').map((n: string) => n[0]).join('')}</AvatarFallback>
            </Avatar>
            
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-lg">{booking.subject}</h3>
              <p className="text-muted-foreground">{booking.teacher}</p>
              
              <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {booking.date}
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {booking.time} ({booking.duration})
                </div>
                <div className="flex items-center gap-1">
                  {booking.mode === "Online" ? (
                    <Video className="h-4 w-4" />
                  ) : (
                    <MapPin className="h-4 w-4" />
                  )}
                  {booking.mode}
                </div>
              </div>
              
              {booking.location && (
                <p className="text-sm text-muted-foreground mt-1">
                  {booking.location}
                </p>
              )}
              
              <div className="flex items-center gap-3 mt-3">
                <Badge 
                  variant={
                    booking.status === "Confirmed" ? "default" :
                    booking.status === "Pending" ? "secondary" :
                    booking.status === "Completed" ? "outline" : "destructive"
                  }
                >
                  {booking.status}
                </Badge>
                <span className="font-semibold text-primary">{booking.price}</span>
                
                {isPast && booking.reviewed && (
                  <div className="flex items-center gap-1">
                    {[...Array(booking.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {!isPast && booking.status === "Confirmed" && (
                <>
                  <DropdownMenuItem onClick={() => handleJoinSession(booking)}>
                    Join Session
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleReschedule(booking)}>
                    Reschedule
                  </DropdownMenuItem>
                </>
              )}
              {!isPast && (
                <DropdownMenuItem onClick={() => handleCancel(booking)} className="text-destructive">
                  Cancel
                </DropdownMenuItem>
              )}
              {isPast && !booking.reviewed && (
                <DropdownMenuItem onClick={() => handleLeaveReview(booking)}>
                  Leave Review
                </DropdownMenuItem>
              )}
              <DropdownMenuItem>
                <MessageSquare className="h-4 w-4 mr-2" />
                Message Teacher
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {!isPast && booking.status === "Confirmed" && (
          <div className="mt-4 pt-4 border-t border-border">
            <Button 
              className="w-full" 
              onClick={() => handleJoinSession(booking)}
            >
              {booking.mode === "Online" ? "Join Online Session" : "View Location"}
            </Button>
          </div>
        )}

        {isPast && !booking.reviewed && (
          <div className="mt-4 pt-4 border-t border-border">
            <Button 
              variant="outline" 
              className="w-full"
              onClick={() => handleLeaveReview(booking)}
            >
              <Star className="h-4 w-4 mr-2" />
              Leave Review
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );

  const filteredUpcoming = upcomingBookings.filter(booking =>
    booking.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
    booking.teacher.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredPast = pastBookings.filter(booking =>
    booking.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
    booking.teacher.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">My Bookings</h2>
          <p className="text-muted-foreground">Manage your learning sessions</p>
        </div>
        <Button>Book New Session</Button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
        <Input
          placeholder="Search bookings..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      <Tabs defaultValue="upcoming" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="upcoming">
            Upcoming ({filteredUpcoming.length})
          </TabsTrigger>
          <TabsTrigger value="past">
            Past ({filteredPast.length})
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="upcoming" className="space-y-4">
          {filteredUpcoming.length > 0 ? (
            filteredUpcoming.map(booking => renderBookingCard(booking))
          ) : (
            <Card>
              <CardContent className="p-8 text-center">
                <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No upcoming sessions</h3>
                <p className="text-muted-foreground mb-4">Book a session with your favorite teacher</p>
                <Button>Browse Teachers</Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>
        
        <TabsContent value="past" className="space-y-4">
          {filteredPast.length > 0 ? (
            filteredPast.map(booking => renderBookingCard(booking, true))
          ) : (
            <Card>
              <CardContent className="p-8 text-center">
                <Clock className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No past sessions</h3>
                <p className="text-muted-foreground">Your completed sessions will appear here</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};