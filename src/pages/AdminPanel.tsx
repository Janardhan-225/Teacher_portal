import React, { useEffect, useState } from 'react';
import AdminSidebar from '@/components/admin/AdminSidebar';
import { DashboardStats } from '@/lib/types';
import { Outlet, useLocation } from 'react-router-dom';
import { useUser } from '@clerk/clerk-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { 
  Users, DollarSign, CalendarCheck, Clock, Gavel, BriefcaseBusiness,
  TrendingUp, AlertTriangle, CheckCircle, Moon, Sun, Bell
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface CountUpProps {
  end: number;
  duration?: number;
  separator?: string;
}

const CountUp: React.FC<CountUpProps> = ({ end, duration = 2000 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [end, duration]);

  return <>{count.toLocaleString()}</>;
};

const AdminPanel: React.FC = () => {
  const { user } = useUser();
  const location = useLocation();
  const adminRole = user?.publicMetadata?.role as 'super_admin' | 'admin' | 'moderator' | undefined;
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme === 'dark' || (savedTheme === null && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const handleThemeToggle = () => {
    setIsDarkMode(prev => !prev);
  };

  const mockDashboardStats: DashboardStats = {
    activeUsers: 1234,
    revenue: 123456.78,
    totalBookings: 567,
    pendingPayouts: 8901.23,
    disputes: 12,
    jobsPosted: 45,
    jobFillRate: 0.75,
    growthTrends: [
      { date: '2023-01', users: 1000, revenue: 100000 },
      { date: '2023-02', users: 1100, revenue: 110000 },
      { date: '2023-03', users: 1200, revenue: 120000 },
      { date: '2023-04', users: 1234, revenue: 123456.78 },
    ],
  };

  const revenueData = [
    { month: 'Jan', revenue: 100000, bookings: 450 },
    { month: 'Feb', revenue: 110000, bookings: 480 },
    { month: 'Mar', revenue: 120000, bookings: 520 },
    { month: 'Apr', revenue: 123456, bookings: 567 },
  ];

  const userTypeData = [
    { name: 'Students', value: 60, color: '#8884d8' },
    { name: 'Teachers', value: 30, color: '#82ca9d' },
    { name: 'Institutes', value: 10, color: '#ffc658' },
  ];

  const isOnDashboard = location.pathname === '/admin' || location.pathname === '/admin/';

  return (
    <div className="min-h-screen bg-background">
      {/* Admin Navigation Bar */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold">Admin Dashboard</h1>
            <Badge variant="destructive" className="animate-pulse">
              Admin
            </Badge>
          </div>
          
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm">
              <Bell className="h-4 w-4" />
            </Button>
            
            <div className="flex items-center gap-2">
              <Sun className="h-4 w-4" />
              <Switch
                checked={isDarkMode}
                onCheckedChange={handleThemeToggle}
                className="data-[state=checked]:bg-primary"
              />
              <Moon className="h-4 w-4" />
            </div>
            
            <div className="flex items-center gap-2">
              <div className="text-sm">
                <p className="font-medium">{user?.firstName} {user?.lastName}</p>
                <p className="text-xs text-muted-foreground">{adminRole?.replace('_', ' ')}</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        <AdminSidebar adminRole={adminRole} />

        {/* Main content */}
        <main className="flex-1 p-6 space-y-6">
          {isOnDashboard && (
            <>
              {/* Dashboard Overview Stats */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
                <Card className="glass-card animate-scale-in">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Active Users</CardTitle>
                    <Users className="h-4 w-4 text-emerald-600" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-emerald-600">
                      <CountUp end={mockDashboardStats.activeUsers} />
                    </div>
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <TrendingUp className="h-3 w-3 text-emerald-500" />
                      +20.1% from last month
                    </p>
                  </CardContent>
                </Card>

                <Card className="glass-card animate-scale-in" style={{ animationDelay: '0.1s' }}>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Revenue</CardTitle>
                    <DollarSign className="h-4 w-4 text-blue-600" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-blue-600">
                      ₹<CountUp end={mockDashboardStats.revenue} />
                    </div>
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <TrendingUp className="h-3 w-3 text-emerald-500" />
                      +15.5% from last month
                    </p>
                  </CardContent>
                </Card>

                <Card className="glass-card animate-scale-in" style={{ animationDelay: '0.2s' }}>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Bookings</CardTitle>
                    <CalendarCheck className="h-4 w-4 text-purple-600" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-purple-600">
                      <CountUp end={mockDashboardStats.totalBookings} />
                    </div>
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <TrendingUp className="h-3 w-3 text-emerald-500" />
                      +10.2% from last month
                    </p>
                  </CardContent>
                </Card>

                <Card className="glass-card animate-scale-in" style={{ animationDelay: '0.3s' }}>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Pending Payouts</CardTitle>
                    <Clock className="h-4 w-4 text-orange-600" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-orange-600">
                      ₹<CountUp end={mockDashboardStats.pendingPayouts} />
                    </div>
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <AlertTriangle className="h-3 w-3 text-orange-500" />
                      Requires attention
                    </p>
                  </CardContent>
                </Card>

                <Card className="glass-card animate-scale-in" style={{ animationDelay: '0.4s' }}>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Open Disputes</CardTitle>
                    <Gavel className="h-4 w-4 text-red-600" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-red-600">
                      <CountUp end={mockDashboardStats.disputes} />
                    </div>
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <AlertTriangle className="h-3 w-3 text-red-500" />
                      Currently open
                    </p>
                  </CardContent>
                </Card>

                <Card className="glass-card animate-scale-in" style={{ animationDelay: '0.5s' }}>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Jobs Posted</CardTitle>
                    <BriefcaseBusiness className="h-4 w-4 text-indigo-600" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-indigo-600">
                      <CountUp end={mockDashboardStats.jobsPosted} />
                    </div>
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <CheckCircle className="h-3 w-3 text-emerald-500" />
                      {Math.round(mockDashboardStats.jobFillRate * 100)}% fill rate
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Charts Section */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="glass-card animate-fade-in">
                  <CardHeader>
                    <CardTitle>Revenue & Bookings Trend</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={revenueData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Line 
                          type="monotone" 
                          dataKey="revenue" 
                          stroke="#3b82f6" 
                          strokeWidth={3}
                          dot={{ r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="bookings" 
                          stroke="#10b981" 
                          strokeWidth={3}
                          dot={{ r: 6 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card className="glass-card animate-fade-in" style={{ animationDelay: '0.2s' }}>
                  <CardHeader>
                    <CardTitle>User Distribution</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={userTypeData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {userTypeData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>

              {/* Quick Actions */}
              <Card className="glass-card animate-slide-in-right">
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <Button variant="outline" className="h-20 flex flex-col gap-2 hover-scale">
                      <Users className="h-6 w-6" />
                      <span>Manage Users</span>
                    </Button>
                    <Button variant="outline" className="h-20 flex flex-col gap-2 hover-scale">
                      <Gavel className="h-6 w-6" />
                      <span>Review Reports</span>
                    </Button>
                    <Button variant="outline" className="h-20 flex flex-col gap-2 hover-scale">
                      <DollarSign className="h-6 w-6" />
                      <span>Process Payouts</span>
                    </Button>
                    <Button variant="outline" className="h-20 flex flex-col gap-2 hover-scale">
                      <BriefcaseBusiness className="h-6 w-6" />
                      <span>Moderate Jobs</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </>
          )}

          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminPanel;
