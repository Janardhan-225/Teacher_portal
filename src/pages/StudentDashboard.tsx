import React, { useState } from "react";
import { StudentSidebar } from "@/components/student/StudentSidebar";
import { StudentOverview } from "@/components/student/StudentOverview";
import { StudentBookings } from "@/components/student/StudentBookings";
import { StudentTeachers } from "@/components/student/StudentTeachers";
import { StudentCalendar } from "@/components/student/StudentCalendar";
import { StudentReviews } from "@/components/student/StudentReviews";
import { StudentSettings } from "@/components/student/StudentSettings";
import { StudentMessages } from "@/components/student/StudentMessages";
import { SidebarProvider } from "@/components/ui/sidebar";

const StudentDashboard = () => {
  const [activeSection, setActiveSection] = useState("overview");

  const renderSection = () => {
    switch (activeSection) {
      case "overview":
        return <StudentOverview />;
      case "bookings":
        return <StudentBookings />;
      case "teachers":
        return <StudentTeachers />;
      case "calendar":
        return <StudentCalendar />;
      case "reviews":
        return <StudentReviews />;
      case "messages":
        return <StudentMessages />;
      case "settings":
        return <StudentSettings />;
      default:
        return <StudentOverview />;
    }
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-gradient-to-br from-background to-secondary/20">
        <StudentSidebar 
          activeSection={activeSection} 
          onSectionChange={setActiveSection} 
        />
        <main className="flex-1 p-6">
          <div className="max-w-7xl mx-auto">
            <header className="mb-8">
              <h1 className="text-3xl font-bold text-foreground mb-2">
                Student Dashboard
              </h1>
              <p className="text-muted-foreground">
                Manage your learning journey and sessions
              </p>
            </header>
            {renderSection()}
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
};

export default StudentDashboard;