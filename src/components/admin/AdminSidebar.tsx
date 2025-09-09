import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { 
  LayoutDashboard, Users, FileText, BriefcaseBusiness, 
  AlertTriangle, BarChart3, CreditCard, Settings, 
  FileCheck, ChevronRight 
} from 'lucide-react';

interface AdminSidebarProps {
  adminRole: 'super_admin' | 'admin' | 'moderator' | undefined;
}

const AdminSidebar: React.FC<AdminSidebarProps> = ({ adminRole }) => {
  const location = useLocation();

  const canViewUsers = adminRole && ['super_admin', 'admin'].includes(adminRole);
  const canViewContent = adminRole && ['super_admin', 'admin', 'moderator'].includes(adminRole);
  const canViewJobs = adminRole && ['super_admin', 'admin'].includes(adminRole);
  const canViewReports = adminRole && ['super_admin', 'admin', 'moderator'].includes(adminRole);
  const canViewAnalytics = adminRole && ['super_admin', 'admin'].includes(adminRole);
  const canViewPayments = adminRole && ['super_admin', 'admin'].includes(adminRole);
  const canViewSettings = adminRole === 'super_admin';
  const canViewAuditLogs = adminRole === 'super_admin';

  const navigationItems = [
    {
      title: 'Dashboard',
      href: '/admin',
      icon: LayoutDashboard,
      show: true,
    },
    {
      title: 'Users',
      href: '/admin/users',
      icon: Users,
      show: canViewUsers,
    },
    {
      title: 'Content',
      href: '/admin/content',
      icon: FileText,
      show: canViewContent,
    },
    {
      title: 'Jobs',
      href: '/admin/jobs',
      icon: BriefcaseBusiness,
      show: canViewJobs,
    },
    {
      title: 'Reports',
      href: '/admin/reports',
      icon: AlertTriangle,
      show: canViewReports,
    },
    {
      title: 'Analytics',
      href: '/admin/analytics',
      icon: BarChart3,
      show: canViewAnalytics,
    },
    {
      title: 'Payments',
      href: '/admin/payments',
      icon: CreditCard,
      show: canViewPayments,
    },
    {
      title: 'Settings',
      href: '/admin/settings',
      icon: Settings,
      show: canViewSettings,
    },
    {
      title: 'Audit Logs',
      href: '/admin/audit-logs',
      icon: FileCheck,
      show: canViewAuditLogs,
    },
  ];

  return (
    <aside className="w-64 border-r bg-card/50 backdrop-blur supports-[backdrop-filter]:bg-card/50">
      <div className="flex h-full flex-col">
        <div className="flex h-16 items-center border-b px-6">
          <h2 className="text-lg font-semibold">Navigation</h2>
        </div>
        
        <nav className="flex-1 space-y-1 px-3 py-4">
          {navigationItems.map((item) => {
            if (!item.show) return null;
            
            const isActive = location.pathname === item.href || 
                           (item.href !== '/admin' && location.pathname.startsWith(item.href));
            
            return (
              <NavLink
                key={item.href}
                to={item.href}
                className={cn(
                  "group flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200 hover:bg-accent hover:text-accent-foreground",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <div className="flex items-center gap-3">
                  <item.icon className={cn(
                    "h-4 w-4 transition-colors",
                    isActive ? "text-primary-foreground" : "text-muted-foreground group-hover:text-foreground"
                  )} />
                  <span>{item.title}</span>
                </div>
                {isActive && (
                  <ChevronRight className="h-4 w-4 text-primary-foreground" />
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>
    </aside>
  );
};

export default AdminSidebar;
