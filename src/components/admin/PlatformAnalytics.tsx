import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { DashboardStats } from '@/lib/types';

const mockDashboardStats: DashboardStats = {
  activeUsers: 1234,
  revenue: 123456.78,
  totalBookings: 567,
  pendingPayouts: 8901.23,
  disputes: 12,
  jobsPosted: 45,
  jobFillRate: 0.75,
  growthTrends: [
    { date: 'Jan', users: 1000, revenue: 100000 },
    { date: 'Feb', users: 1100, revenue: 110000 },
    { date: 'Mar', users: 1200, revenue: 120000 },
    { date: 'Apr', users: 1234, revenue: 123456.78 },
    { date: 'May', users: 1300, revenue: 130000 },
    { date: 'Jun', users: 1400, revenue: 145000 },
  ],
};

const PlatformAnalytics: React.FC = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold mb-4">Platform Analytics</h2>

      {/* User Growth Trend */}
      <Card variant="glass">
        <CardHeader>
          <CardTitle>User Growth & Revenue Trends</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={mockDashboardStats.growthTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis yAxisId="left" />
                <YAxis yAxisId="right" orientation="right" />
                <Tooltip />
                <Legend />
                <Line yAxisId="left" type="monotone" dataKey="users" stroke="#8884d8" name="Users" />
                <Line yAxisId="right" type="monotone" dataKey="revenue" stroke="#82ca9d" name="Revenue" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Job Fill Rate */}
      <Card variant="glass">
        <CardHeader>
          <CardTitle>Job Fill Rate</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[{ name: 'Job Fill Rate', value: mockDashboardStats.jobFillRate * 100 }]}>
                <XAxis dataKey="name" />
                <YAxis domain={[0, 100]} label={{ value: '%', position: 'insideTopLeft', offset: 10 }} />
                <Tooltip />
                <Bar dataKey="value" fill="#8884d8" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-center text-sm text-muted-foreground mt-4">Current Job Fill Rate: {(mockDashboardStats.jobFillRate * 100).toFixed(2)}%</p>
        </CardContent>
      </Card>

      {/* Placeholder for other analytics (Retention, Conversion, Top Teachers/Institutes, Payment Flows) */}
      <Card variant="glass">
        <CardHeader>
          <CardTitle>Other Analytics</CardTitle>
        </CardHeader>
        <CardContent className="text-muted-foreground">
          <p>Additional charts for Retention, Conversion, Top Teachers/Institutes, and Payment Flows will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default PlatformAnalytics;
