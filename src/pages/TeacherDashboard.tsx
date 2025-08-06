import { useState } from "react";
import Navigation from "@/components/Navigation";
import { TeacherSidebar } from "@/components/teacher/TeacherSidebar";
import { TeacherOverview } from "@/components/teacher/TeacherOverview";
import { TeacherBookings } from "@/components/teacher/TeacherBookings";
import { TeacherApplications } from "@/components/teacher/TeacherApplications";
import { TeacherCalendar } from "@/components/teacher/TeacherCalendar";
import { TeacherEarnings } from "@/components/teacher/TeacherEarnings";
import { TeacherReviewsManager } from "@/components/teacher/TeacherReviewsManager";
import { TeacherSettings } from "@/components/teacher/TeacherSettings";
import { TeacherMessages } from "@/components/teacher/TeacherMessages";

export default function TeacherDashboard() {
  const [activeSection, setActiveSection] = useState("overview");

  const renderContent = () => {
    switch (activeSection) {
      case "overview":
        return <TeacherOverview />;
      case "bookings":
        return <TeacherBookings />;
      case "applications":
        return <TeacherApplications />;
      case "calendar":
        return <TeacherCalendar />;
      case "earnings":
        return <TeacherEarnings />;
      case "reviews":
        return <TeacherReviewsManager />;
      case "messages":
        return <TeacherMessages />;
      case "settings":
        return <TeacherSettings />;
      default:
        return <TeacherOverview />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="flex h-screen pt-16">
        <TeacherSidebar 
          activeSection={activeSection} 
          onSectionChange={setActiveSection} 
        />
        <main className="flex-1 overflow-auto">
          <div className="p-6">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
}