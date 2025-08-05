import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Users, 
  Briefcase, 
  Calendar, 
  TrendingUp,
  Plus,
  Clock,
  CheckCircle,
  AlertCircle
} from "lucide-react";

export const DashboardOverview = () => {
  const stats = [
    { label: "Active Teachers", value: "24", icon: Users, trend: "+12%" },
    { label: "Open Jobs", value: "8", icon: Briefcase, trend: "+3" },
    { label: "This Week's Sessions", value: "156", icon: Calendar, trend: "+18%" },
    { label: "Applications", value: "42", icon: TrendingUp, trend: "+25%" },
  ];

  const recentActivity = [
    { type: "application", message: "New application for Math Teacher position", time: "2 hours ago", status: "new" },
    { type: "booking", message: "Physics session scheduled with Dr. Smith", time: "4 hours ago", status: "confirmed" },
    { type: "job", message: "Chemistry Teacher job posting expired", time: "6 hours ago", status: "expired" },
    { type: "message", message: "Message from Sarah Johnson about interview", time: "1 day ago", status: "unread" },
  ];

  const upcomingSessions = [
    { subject: "Mathematics", teacher: "Prof. Anderson", time: "10:00 AM", students: 25 },
    { subject: "Physics", teacher: "Dr. Smith", time: "2:00 PM", students: 18 },
    { subject: "Chemistry", teacher: "Ms. Brown", time: "4:00 PM", students: 22 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here's what's happening at your institute.</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Post New Job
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
        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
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
                    <CheckCircle className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{session.subject}</p>
                    <p className="text-sm text-muted-foreground">{session.teacher}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium text-foreground">{session.time}</p>
                  <p className="text-sm text-muted-foreground">{session.students} students</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};