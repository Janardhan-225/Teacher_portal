import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Badge } from "@/components/ui/badge";
import { CalendarDays, Clock, Video, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";

interface AvailabilitySlot {
  date: string;
  time: string;
  mode: "online" | "offline";
  available: boolean;
}

interface TeacherAvailabilityProps {
  availability: AvailabilitySlot[];
  onSlotSelect: (date: Date, time: string, mode: string) => void;
}

// Mock availability data
const mockAvailability = [
  { date: "2024-01-15", time: "09:00", mode: "online" as const, available: true },
  { date: "2024-01-15", time: "14:00", mode: "offline" as const, available: true },
  { date: "2024-01-15", time: "16:00", mode: "online" as const, available: true },
  { date: "2024-01-16", time: "10:00", mode: "online" as const, available: true },
  { date: "2024-01-16", time: "15:00", mode: "offline" as const, available: true },
  { date: "2024-01-17", time: "09:00", mode: "online" as const, available: true },
  { date: "2024-01-17", time: "13:00", mode: "online" as const, available: true },
];

export const TeacherAvailability = ({ onSlotSelect }: TeacherAvailabilityProps) => {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  
  // Get slots for selected date
  const getSelectedDateSlots = () => {
    if (!selectedDate) return [];
    const dateStr = format(selectedDate, "yyyy-MM-dd");
    return mockAvailability.filter(slot => slot.date === dateStr);
  };

  const handleSlotClick = (time: string, mode: string) => {
    if (selectedDate) {
      onSlotSelect(selectedDate, time, mode);
    }
  };

  const availableDates = mockAvailability.map(slot => new Date(slot.date));

  return (
    <Card className="category-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CalendarDays className="w-5 h-5 text-primary" />
          Availability
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Calendar */}
        <div className="flex justify-center">
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={setSelectedDate}
            className={cn("p-3 pointer-events-auto")}
            modifiers={{
              available: availableDates,
            }}
            modifiersStyles={{
              available: {
                backgroundColor: "hsl(var(--primary))",
                color: "hsl(var(--primary-foreground))",
                borderRadius: "50%",
              },
            }}
            disabled={(date) => {
              const today = new Date();
              today.setHours(0, 0, 0, 0);
              return date < today;
            }}
          />
        </div>

        {/* Time Slots for Selected Date */}
        {selectedDate && (
          <div className="space-y-3">
            <h4 className="font-medium text-sm">
              Available slots for {format(selectedDate, "MMMM d, yyyy")}
            </h4>
            
            <div className="space-y-2">
              {getSelectedDateSlots().length > 0 ? (
                getSelectedDateSlots().map((slot, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    className="w-full justify-between hover:bg-primary hover:text-primary-foreground"
                    onClick={() => handleSlotClick(slot.time, slot.mode)}
                  >
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>{slot.time}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      {slot.mode === "online" ? (
                        <Video className="w-4 h-4" />
                      ) : (
                        <Users className="w-4 h-4" />
                      )}
                      <Badge variant="secondary" className="text-xs">
                        {slot.mode === "online" ? "Online" : "In-Person"}
                      </Badge>
                    </div>
                  </Button>
                ))
              ) : (
                <div className="text-center py-4 text-muted-foreground">
                  No available slots for this date
                </div>
              )}
            </div>
          </div>
        )}

        {/* Quick Booking */}
        <div className="pt-4 border-t border-border">
          <div className="text-center space-y-2">
            <p className="text-sm text-muted-foreground">
              Need a different time?
            </p>
            <Button variant="outline" size="sm" className="w-full">
              Request Custom Time
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};