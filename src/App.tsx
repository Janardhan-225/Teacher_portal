import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import BrowseTeachers from "./pages/BrowseTeachers";
import TeacherProfile from "./pages/TeacherProfile";
import JobBoard from "./pages/JobBoard";
import InstituteHub from "./pages/InstituteHub";
import TeacherDashboard from "./pages/TeacherDashboard";
import StudentDashboard from "./pages/StudentDashboard";
import { NotificationsInbox } from "./pages/NotificationsInbox";
import { ProfileSettings } from "./pages/ProfileSettings";
import NotFound from "./pages/NotFound";
import AdminPanel from "./pages/AdminPanel";
import UserManagement from "./components/admin/UserManagement";
import ContentModeration from "./components/admin/ContentModeration";
import JobManagement from "./components/admin/JobManagement";
import PlatformAnalytics from "./components/admin/PlatformAnalytics";
import PaymentsBilling from "./components/admin/PaymentsBilling";
import ReportsDisputes from "./components/admin/ReportsDisputes";
import SiteSettingsComponent from "./components/admin/SiteSettings";
import AuditLogs from "./components/admin/AuditLogs";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/browse-teachers" element={<BrowseTeachers />} />
          <Route path="/teacher/:id" element={<TeacherProfile />} />
          <Route path="/jobs" element={<JobBoard />} />
          <Route path="/institute" element={<InstituteHub />} />
          <Route path="/teacher-dashboard" element={<TeacherDashboard />} />
          <Route path="/student-dashboard" element={<StudentDashboard />} />
          <Route path="/notifications" element={<NotificationsInbox />} />
          <Route path="/profile" element={<ProfileSettings />} />
          <Route path="/admin" element={<AdminPanel />} >
            <Route path="dashboard" element={<div>Admin Dashboard Content</div>} />
            <Route path="users" element={<UserManagement />} />
            <Route path="content" element={<ContentModeration />} />
            <Route path="jobs" element={<JobManagement />} />
            <Route path="reports" element={<ReportsDisputes />} />
            <Route path="analytics" element={<PlatformAnalytics />} />
            <Route path="payments" element={<PaymentsBilling />} />
            <Route path="settings" element={<SiteSettingsComponent />} />
            <Route path="audit-logs" element={<AuditLogs />} />
            <Route index element={<Navigate to="dashboard" replace />} />
          </Route>
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
