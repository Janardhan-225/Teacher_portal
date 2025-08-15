import React from 'react';
import { Link } from 'react-router-dom';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { useEffect, useState } from 'react';

interface AdminSidebarProps {
  adminRole: 'super_admin' | 'admin' | 'moderator' | undefined;
}

const AdminSidebar: React.FC<AdminSidebarProps> = ({ adminRole }) => {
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

  const canViewUsers = adminRole && ['super_admin', 'admin'].includes(adminRole);
  const canViewContent = adminRole && ['super_admin', 'admin', 'moderator'].includes(adminRole);
  const canViewJobs = adminRole && ['super_admin', 'admin'].includes(adminRole);
  const canViewReports = adminRole && ['super_admin', 'admin', 'moderator'].includes(adminRole);
  const canViewAnalytics = adminRole && ['super_admin', 'admin'].includes(adminRole);
  const canViewPayments = adminRole && ['super_admin', 'admin'].includes(adminRole);
  const canViewSettings = adminRole === 'super_admin';
  const canViewAuditLogs = adminRole === 'super_admin';

  return (
    <aside className="w-64 bg-white dark:bg-gray-800 shadow-md p-4">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">
        Admin Panel <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">Badge</span>
      </h2>
      <nav>
        <ul>
          <li className="mb-2"><Link to="/admin/dashboard" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400">Dashboard</Link></li>
          {canViewUsers && <li className="mb-2"><Link to="/admin/users" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400">Users</Link></li>}
          {canViewContent && <li className="mb-2"><Link to="/admin/content" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400">Content</Link></li>}
          {canViewJobs && <li className="mb-2"><Link to="/admin/jobs" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400">Jobs</Link></li>}
          {canViewReports && <li className="mb-2"><Link to="/admin/reports" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400">Reports</Link></li>}
          {canViewAnalytics && <li className="mb-2"><Link to="/admin/analytics" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400">Analytics</Link></li>}
          {canViewPayments && <li className="mb-2"><Link to="/admin/payments" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400">Payments</Link></li>}
          {canViewSettings && <li className="mb-2"><Link to="/admin/settings" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400">Settings</Link></li>}
          {canViewAuditLogs && <li className="mb-2"><Link to="/admin/audit-logs" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400">Audit Logs</Link></li>}
        </ul>
      </nav>
      <div className="mt-8 pt-4 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between">
        <Label htmlFor="dark-mode-toggle" className="text-gray-700 dark:text-gray-300">Dark Mode</Label>
        <Switch
          id="dark-mode-toggle"
          checked={isDarkMode}
          onCheckedChange={handleThemeToggle}
        />
      </div>
    </aside>
  );
};

export default AdminSidebar;
