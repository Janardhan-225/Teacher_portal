import { useState } from "react";
import Navigation from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { InstituteSidebar } from "@/components/institute/InstituteSidebar";
import { DashboardOverview } from "@/components/institute/DashboardOverview";
import { JobManagement } from "@/components/institute/JobManagement";
import { TeacherManagement } from "@/components/institute/TeacherManagement";
import { BookingsCalendar } from "@/components/institute/BookingsCalendar";
import { MessageCenter } from "@/components/institute/MessageCenter";
import { AnalyticsPanel } from "@/components/institute/AnalyticsPanel";
import { InstituteSettings } from "@/components/institute/InstituteSettings";

const InstituteHub = () => {
  const [activeSection, setActiveSection] = useState("dashboard");

  const renderContent = () => {
    switch (activeSection) {
      case "dashboard":
        return <DashboardOverview />;
      case "jobs":
        return <JobManagement />;
      case "teachers":
        return <TeacherManagement />;
      case "bookings":
        return <BookingsCalendar />;
      case "messages":
        return <MessageCenter />;
      case "analytics":
        return <AnalyticsPanel />;
      case "settings":
        return <InstituteSettings />;
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="flex min-h-[calc(100vh-4rem)]">
        <InstituteSidebar 
          activeSection={activeSection}
          onSectionChange={setActiveSection}
        />
        
        <main className="flex-1 p-6 overflow-auto">
          <div className="max-w-7xl mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>
      
      <Footer />
    </div>
  );
};

export default InstituteHub;