import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Calendar, 
  FileText, 
  DollarSign, 
  Star,
  Clock,
  Users,
  TrendingUp,
  Bell,
  Play,
  CheckCircle,
  AlertCircle
} from "lucide-react";

export const TeacherOverview = () => {
  const stats = [
    { label: "Upcoming Sessions", value: "8", icon: Calendar, trend: "+2 this week" },
    { label: "Active Applications", value: "3", icon: FileText, trend: "2 pending" },
    { label: "This Month's Earnings", value: "$2,450", icon: DollarSign, trend: "+15%" },
    { label: "Average Rating", value: "4.9", icon: Star, trend: "98% positive" },
  ];

  const upcomingSessions = [
    { subject: "Mathematics", student: "John Doe", time: "10:00 AM", mode: "Online", status: "confirmed" },
    { subject: "Physics", student: "Jane Smith", time: "2:00 PM", mode: "Offline", status: "confirmed" },
    { subject: "Chemistry", student: "Mike Johnson", time: "4:00 PM", mode: "Online", status: "pending" },
  ];

  const recentActivity = [
    { type: "booking", message: "New session booked with Sarah Wilson", time: "2 hours ago", status: "new" },
    { type: "application", message: "Interview scheduled for Math Teacher position", time: "4 hours ago", status: "important" },
    { type: "review", message: "New 5-star review from Physics student", time: "6 hours ago", status: "positive" },
    { type: "payment", message: "Payment received for last week's sessions", time: "1 day ago", status: "completed" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Welcome back, Prof. Anderson</h1>
          <p className="text-muted-foreground">Here's your teaching activity overview.</p>
        </div>
        <Button className="gap-2">
          <Clock className="h-4 w-4" />
          Update Availability
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="animate-fade-in">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                    <Badge variant="secondary" className="mt-1 text-xs">
                      {stat.trend}
                    </Badge>
                  </div>
                  <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Sessions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Today's Sessions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {upcomingSessions.map((session, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    {session.status === "confirmed" ? (
                      <CheckCircle className="h-5 w-5 text-primary" />
                    ) : (
                      <AlertCircle className="h-5 w-5 text-warning" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{session.subject}</p>
                    <p className="text-sm text-muted-foreground">{session.student}</p>
                  </div>
                </div>
                <div className="text-right flex items-center gap-2">
                  <div>
                    <p className="font-medium text-foreground">{session.time}</p>
                    <p className="text-sm text-muted-foreground">{session.mode}</p>
                  </div>
                  {session.mode === "Online" && session.status === "confirmed" && (
                    <Button size="sm" variant="outline" className="gap-1">
                      <Play className="h-3 w-3" />
                      Join
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                <div className="h-2 w-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground">{activity.message}</p>
                  <p className="text-xs text-muted-foreground">{activity.time}</p>
                </div>
                <Badge 
                  variant={activity.status === "new" ? "default" : "secondary"}
                  className="text-xs"
                >
                  {activity.status}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            <Button variant="outline" className="gap-2">
              <Calendar className="h-4 w-4" />
              View Full Schedule
            </Button>
            <Button variant="outline" className="gap-2">
              <FileText className="h-4 w-4" />
              Check Applications
            </Button>
            <Button variant="outline" className="gap-2">
              <Star className="h-4 w-4" />
              Manage Reviews
            </Button>
            <Button variant="outline" className="gap-2">
              <DollarSign className="h-4 w-4" />
              View Earnings
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};