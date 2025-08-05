import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Clock,
  DollarSign,
  Calendar,
  Star,
  Target
} from "lucide-react";

export const AnalyticsPanel = () => {
  const performanceMetrics = [
    { label: "Total Sessions", value: "1,245", change: "+12%", trend: "up" },
    { label: "Active Students", value: "456", change: "+8%", trend: "up" },
    { label: "Teacher Utilization", value: "87%", change: "+5%", trend: "up" },
    { label: "Average Rating", value: "4.8", change: "+0.2", trend: "up" },
  ];

  const topTeachers = [
    { name: "Dr. Sarah Johnson", subject: "Mathematics", rating: 4.9, sessions: 156 },
    { name: "Prof. Michael Chen", subject: "Physics", rating: 4.8, sessions: 142 },
    { name: "Ms. Emily Rodriguez", subject: "Chemistry", rating: 4.7, sessions: 128 },
    { name: "Dr. James Wilson", subject: "Biology", rating: 4.6, sessions: 115 },
  ];

  const subjectPerformance = [
    { subject: "Mathematics", sessions: 285, satisfaction: 94, growth: "+15%" },
    { subject: "Physics", sessions: 234, satisfaction: 92, growth: "+12%" },
    { subject: "Chemistry", sessions: 198, satisfaction: 89, growth: "+8%" },
    { subject: "Biology", sessions: 167, satisfaction: 91, growth: "+6%" },
  ];

  const monthlyStats = [
    { month: "Jan", sessions: 185, revenue: 12500 },
    { month: "Feb", sessions: 201, revenue: 13200 },
    { month: "Mar", sessions: 234, revenue: 15100 },
    { month: "Apr", sessions: 198, revenue: 14300 },
    { month: "May", sessions: 267, revenue: 17800 },
    { month: "Jun", sessions: 245, revenue: 16900 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Analytics</h1>
          <p className="text-muted-foreground">Track performance and insights</p>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {performanceMetrics.map((metric, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{metric.label}</p>
                  <p className="text-2xl font-bold text-foreground">{metric.value}</p>
                  <Badge variant="secondary" className="mt-1 text-xs">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    {metric.change}
                  </Badge>
                </div>
                <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <BarChart3 className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="teachers">Teachers</TabsTrigger>
          <TabsTrigger value="subjects">Subjects</TabsTrigger>
          <TabsTrigger value="revenue">Revenue</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Monthly Sessions Chart Placeholder */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Monthly Sessions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center border-2 border-dashed border-muted rounded-lg">
                  <div className="text-center">
                    <BarChart3 className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                    <p className="text-muted-foreground">Sessions Chart</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Student Satisfaction Chart Placeholder */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="h-5 w-5" />
                  Student Satisfaction
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center border-2 border-dashed border-muted rounded-lg">
                  <div className="text-center">
                    <Target className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                    <p className="text-muted-foreground">Satisfaction Chart</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="teachers" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Top Performing Teachers
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topTeachers.map((teacher, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="h-8 w-8 bg-primary/10 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-primary">#{index + 1}</span>
                      </div>
                      <div>
                        <h4 className="font-medium text-foreground">{teacher.name}</h4>
                        <p className="text-sm text-muted-foreground">{teacher.subject}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6 text-sm">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                        <span>{teacher.rating}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span>{teacher.sessions} sessions</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="subjects" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Subject Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {subjectPerformance.map((subject, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h4 className="font-medium text-foreground">{subject.subject}</h4>
                      <p className="text-sm text-muted-foreground">{subject.sessions} sessions completed</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-center">
                        <p className="text-sm font-medium text-foreground">{subject.satisfaction}%</p>
                        <p className="text-xs text-muted-foreground">Satisfaction</p>
                      </div>
                      <Badge variant="secondary">{subject.growth}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="revenue" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-5 w-5" />
                Revenue Analytics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center border-2 border-dashed border-muted rounded-lg">
                <div className="text-center">
                  <DollarSign className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                  <p className="text-muted-foreground">Revenue Chart</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};