import { Button } from "@/components/ui/button";
import { 
  Home, 
  Calendar, 
  FileText, 
  Clock, 
  DollarSign, 
  Star, 
  MessageSquare, 
  Settings 
} from "lucide-react";

interface TeacherSidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

export const TeacherSidebar = ({ activeSection, onSectionChange }: TeacherSidebarProps) => {
  const menuItems = [
    { id: "overview", label: "Overview", icon: Home },
    { id: "bookings", label: "Bookings", icon: Calendar },
    { id: "applications", label: "Job Applications", icon: FileText },
    { id: "calendar", label: "Availability", icon: Clock },
    { id: "earnings", label: "Earnings", icon: DollarSign },
    { id: "reviews", label: "Reviews", icon: Star },
    { id: "messages", label: "Messages", icon: MessageSquare },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <aside className="w-64 bg-card border-r border-border h-full">
      <div className="p-6">
        <h2 className="text-xl font-bold text-foreground mb-6">Teacher Dashboard</h2>
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <Button
                key={item.id}
                variant={activeSection === item.id ? "default" : "ghost"}
                className="w-full justify-start gap-3"
                onClick={() => onSectionChange(item.id)}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Button>
            );
          })}
        </nav>
      </div>
    </aside>
  );
};