import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  BookOpen, 
  Clock, 
  MessageSquare, 
  Star,
  Calendar,
  Users,
  TrendingUp,
  CheckCircle
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export const StudentOverview = () => {
  const stats = [
    { title: "Upcoming Sessions", value: "3", icon: BookOpen, color: "text-blue-600" },
    { title: "Pending Actions", value: "2", icon: Clock, color: "text-orange-600" },
    { title: "Unread Messages", value: "5", icon: MessageSquare, color: "text-green-600" },
    { title: "Sessions Completed", value: "24", icon: CheckCircle, color: "text-purple-600" },
  ];

  const upcomingSessions = [
    {
      id: 1,
      subject: "Mathematics",
      teacher: "Dr. Sarah Chen",
      date: "Today",
      time: "2:00 PM",
      duration: "1 hour",
      mode: "Online",
      status: "Confirmed",
      avatar: "/placeholder.svg"
    },
    {
      id: 2,
      subject: "Physics",
      teacher: "Prof. Michael Rodriguez",
      date: "Tomorrow",
      time: "10:00 AM",
      duration: "1.5 hours",
      mode: "In-person",
      status: "Confirmed",
      avatar: "/placeholder.svg"
    },
    {
      id: 3,
      subject: "Chemistry",
      teacher: "Dr. Emily Watson",
      date: "Dec 10",
      time: "3:30 PM",
      duration: "1 hour",
      mode: "Online",
      status: "Pending",
      avatar: "/placeholder.svg"
    }
  ];

  const recentActivity = [
    { type: "review", message: "You rated Dr. Sarah Chen 5 stars", time: "2 hours ago" },
    { type: "booking", message: "Session with Prof. Michael Rodriguez confirmed", time: "1 day ago" },
    { type: "message", message: "New message from Dr. Emily Watson", time: "2 days ago" },
    { type: "completion", message: "Completed Biology session", time: "3 days ago" }
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={stat.title} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    {stat.title}
                  </p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
                <stat.icon className={`h-8 w-8 ${stat.color}`} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Sessions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Upcoming Sessions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingSessions.map((session) => (
                <div key={session.id} className="flex items-center gap-4 p-4 rounded-lg border hover:bg-muted/50 transition-colors">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={session.avatar} alt={session.teacher} />
                    <AvatarFallback>{session.teacher.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm">{session.subject}</p>
                    <p className="text-sm text-muted-foreground">{session.teacher}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-muted-foreground">
                        {session.date} at {session.time}
                      </span>
                      <Badge variant="outline" className="text-xs">
                        {session.mode}
                      </Badge>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <Badge 
                      variant={session.status === "Confirmed" ? "default" : "secondary"}
                      className="text-xs"
                    >
                      {session.status}
                    </Badge>
                    {session.status === "Confirmed" && (
                      <Button size="sm" className="text-xs">
                        Join
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4">
              View All Sessions
            </Button>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                  <div className={`p-2 rounded-full ${
                    activity.type === 'review' ? 'bg-yellow-100 text-yellow-600' :
                    activity.type === 'booking' ? 'bg-blue-100 text-blue-600' :
                    activity.type === 'message' ? 'bg-green-100 text-green-600' :
                    'bg-purple-100 text-purple-600'
                  }`}>
                    {activity.type === 'review' && <Star className="h-4 w-4" />}
                    {activity.type === 'booking' && <BookOpen className="h-4 w-4" />}
                    {activity.type === 'message' && <MessageSquare className="h-4 w-4" />}
                    {activity.type === 'completion' && <CheckCircle className="h-4 w-4" />}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm">{activity.message}</p>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button className="h-20 flex flex-col gap-2">
              <Users className="h-6 w-6" />
              Browse Teachers
            </Button>
            <Button variant="outline" className="h-20 flex flex-col gap-2">
              <BookOpen className="h-6 w-6" />
              Book Session
            </Button>
            <Button variant="outline" className="h-20 flex flex-col gap-2">
              <MessageSquare className="h-6 w-6" />
              Messages
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};