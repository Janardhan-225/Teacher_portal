import React, { useEffect, useState } from 'react';
import AdminSidebar from '@/components/admin/AdminSidebar';
import { DashboardStats } from '@/lib/types';
import { Outlet } from 'react-router-dom';
import { useUser } from '@clerk/clerk-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, DollarSign, CalendarCheck, Clock, Gavel, BriefcaseBusiness } from 'lucide-react';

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
  const adminRole = user?.publicMetadata?.role as 'super_admin' | 'admin' | 'moderator' | undefined;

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

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex">
      <AdminSidebar adminRole={adminRole} />

      {/* Main content */}
      <main className="flex-1 p-6">
        <h1 className="text-3xl font-bold mb-6 text-gray-800 dark:text-white">Admin Dashboard</h1>
        {/* Dashboard Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
          <Card variant="glass">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Users</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold"><CountUp end={mockDashboardStats.activeUsers} duration={2.75} separator="," /></div>
              <p className="text-xs text-muted-foreground">+20.1% from last month</p>
            </CardContent>
          </Card>
          <Card variant="glass">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹<CountUp end={mockDashboardStats.revenue} duration={2.75} separator="," /></div>
              <p className="text-xs text-muted-foreground">+15.5% from last month</p>
            </CardContent>
          </Card>
          <Card variant="glass">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Bookings</CardTitle>
              <CalendarCheck className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold"><CountUp end={mockDashboardStats.totalBookings} duration={2.75} /></div>
              <p className="text-xs text-muted-foreground">+10.2% from last month</p>
            </CardContent>
          </Card>
          <Card variant="glass">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Payouts</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹<CountUp end={mockDashboardStats.pendingPayouts} duration={2.75} separator="," /></div>
              <p className="text-xs text-muted-foreground">Requires attention</p>
            </CardContent>
          </Card>
          <Card variant="glass">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Disputes</CardTitle>
              <Gavel className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold"><CountUp end={mockDashboardStats.disputes} duration={2.75} /></div>
              <p className="text-xs text-muted-foreground">Currently open</p>
            </CardContent>
          </Card>
          <Card variant="glass">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Jobs Posted</CardTitle>
              <BriefcaseBusiness className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold"><CountUp end={mockDashboardStats.jobsPosted} duration={2.75} /></div>
              <p className="text-xs text-muted-foreground">Total jobs in platform</p>
            </CardContent>
          </Card>
        </div>

        <Outlet />
      </main>
    </div>
  );
};

export default AdminPanel;
