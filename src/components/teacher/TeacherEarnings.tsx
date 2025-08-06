import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  DollarSign, 
  TrendingUp, 
  Calendar, 
  Download,
  CreditCard,
  Clock,
  Users,
  BookOpen
} from "lucide-react";

export const TeacherEarnings = () => {
  const earnings = {
    thisMonth: 2450,
    lastMonth: 2100,
    thisYear: 28500,
    lastYear: 24000,
    totalSessions: 156,
    averagePerSession: 85,
    topSubject: "Mathematics"
  };

  const recentPayments = [
    {
      id: 1,
      date: "Feb 10, 2024",
      amount: 425,
      sessions: 5,
      institute: "Central High School",
      subject: "Mathematics",
      status: "paid"
    },
    {
      id: 2,
      date: "Feb 5, 2024",
      amount: 320,
      sessions: 4,
      institute: "Springfield Academy",
      subject: "Physics",
      status: "paid"
    },
    {
      id: 3,
      date: "Jan 28, 2024",
      amount: 510,
      sessions: 6,
      institute: "Tech Institute",
      subject: "Chemistry",
      status: "pending"
    }
  ];

  const monthlyData = [
    { month: "Jan", amount: 2100 },
    { month: "Feb", amount: 2450 },
    { month: "Mar", amount: 2200 },
    { month: "Apr", amount: 2800 }
  ];

  const subjectBreakdown = [
    { subject: "Mathematics", sessions: 45, earnings: 950, percentage: 38 },
    { subject: "Physics", sessions: 32, earnings: 720, percentage: 29 },
    { subject: "Chemistry", sessions: 28, earnings: 580, percentage: 24 },
    { subject: "Biology", sessions: 15, earnings: 200, percentage: 9 }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Earnings & Analytics</h1>
          <p className="text-muted-foreground">Track your teaching income and performance.</p>
        </div>
        <Button className="gap-2">
          <Download className="h-4 w-4" />
          Export Report
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">This Month</p>
                <p className="text-2xl font-bold text-foreground">${earnings.thisMonth}</p>
                <Badge variant="secondary" className="mt-1 text-xs">
                  +{((earnings.thisMonth - earnings.lastMonth) / earnings.lastMonth * 100).toFixed(1)}%
                </Badge>
              </div>
              <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <DollarSign className="h-6 w-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">This Year</p>
                <p className="text-2xl font-bold text-foreground">${earnings.thisYear}</p>
                <Badge variant="secondary" className="mt-1 text-xs">
                  +{((earnings.thisYear - earnings.lastYear) / earnings.lastYear * 100).toFixed(1)}%
                </Badge>
              </div>
              <div className="h-12 w-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-secondary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Sessions</p>
                <p className="text-2xl font-bold text-foreground">{earnings.totalSessions}</p>
                <Badge variant="secondary" className="mt-1 text-xs">
                  This month
                </Badge>
              </div>
              <div className="h-12 w-12 bg-accent/10 rounded-lg flex items-center justify-center">
                <Clock className="h-6 w-6 text-accent" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Avg/Session</p>
                <p className="text-2xl font-bold text-foreground">${earnings.averagePerSession}</p>
                <Badge variant="secondary" className="mt-1 text-xs">
                  Per hour
                </Badge>
              </div>
              <div className="h-12 w-12 bg-success/10 rounded-lg flex items-center justify-center">
                <Users className="h-6 w-6 text-success" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Monthly Earnings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {monthlyData.map((month, index) => (
                <div key={month.month} className="flex items-center justify-between">
                  <span className="font-medium">{month.month}</span>
                  <div className="flex items-center gap-3">
                    <div className="w-32 bg-muted rounded-full h-2">
                      <div 
                        className="bg-primary rounded-full h-2" 
                        style={{ width: `${(month.amount / 3000) * 100}%` }}
                      />
                    </div>
                    <span className="font-semibold">${month.amount}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Subject Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Subject Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {subjectBreakdown.map((subject, index) => (
                <div key={subject.subject} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <BookOpen className="h-4 w-4" />
                      <span className="font-medium">{subject.subject}</span>
                    </div>
                    <span className="font-semibold">${subject.earnings}</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span>{subject.sessions} sessions</span>
                    <div className="flex-1 bg-muted rounded-full h-1.5">
                      <div 
                        className="bg-primary rounded-full h-1.5" 
                        style={{ width: `${subject.percentage}%` }}
                      />
                    </div>
                    <span>{subject.percentage}%</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Payments */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Payments</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentPayments.map((payment) => (
              <div key={payment.id} className="flex items-center justify-between p-4 rounded-lg border">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <CreditCard className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{payment.institute}</p>
                    <p className="text-sm text-muted-foreground">
                      {payment.sessions} sessions • {payment.subject}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-foreground">${payment.amount}</p>
                  <div className="flex items-center gap-2">
                    <Badge variant={payment.status === "paid" ? "default" : "secondary"}>
                      {payment.status}
                    </Badge>
                    <span className="text-sm text-muted-foreground">{payment.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};