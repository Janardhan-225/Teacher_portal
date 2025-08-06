import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Plus, 
  Clock, 
  Monitor, 
  MapPin,
  Edit,
  Trash2
} from "lucide-react";

export const TeacherCalendar = () => {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [showAddSlot, setShowAddSlot] = useState(false);

  // Mock availability data
  const availabilitySlots = [
    {
      id: 1,
      date: new Date().toISOString().split('T')[0],
      startTime: "09:00",
      endTime: "10:00",
      mode: "both",
      location: "Room 101",
      isBooked: false
    },
    {
      id: 2,
      date: new Date().toISOString().split('T')[0],
      startTime: "10:00",
      endTime: "11:00",
      mode: "online",
      location: "",
      isBooked: true,
      bookedBy: "John Doe - Mathematics"
    },
    {
      id: 3,
      date: new Date().toISOString().split('T')[0],
      startTime: "14:00",
      endTime: "15:00",
      mode: "offline",
      location: "Room 201",
      isBooked: false
    },
    {
      id: 4,
      date: new Date(Date.now() + 86400000).toISOString().split('T')[0], // Tomorrow
      startTime: "09:00",
      endTime: "10:00",
      mode: "both",
      location: "Room 101",
      isBooked: false
    }
  ];

  const weekDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const timeSlots = Array.from({ length: 24 }, (_, i) => {
    const hour = i.toString().padStart(2, '0');
    return `${hour}:00`;
  });

  const getSelectedDateSlots = () => {
    if (!selectedDate) return [];
    const dateStr = selectedDate.toISOString().split('T')[0];
    return availabilitySlots.filter(slot => slot.date === dateStr);
  };

  const getModeIcon = (mode: string) => {
    switch (mode) {
      case "online": return <Monitor className="h-3 w-3" />;
      case "offline": return <MapPin className="h-3 w-3" />;
      case "both": return <Clock className="h-3 w-3" />;
      default: return <Clock className="h-3 w-3" />;
    }
  };

  const getModeColor = (mode: string) => {
    switch (mode) {
      case "online": return "bg-blue-100 text-blue-800";
      case "offline": return "bg-green-100 text-green-800";
      case "both": return "bg-purple-100 text-purple-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Availability Calendar</h1>
          <p className="text-muted-foreground">Manage your teaching availability and time slots.</p>
        </div>
        <Dialog open={showAddSlot} onOpenChange={setShowAddSlot}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Add Time Slot
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Availability Slot</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="start-time">Start Time</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select start time" />
                    </SelectTrigger>
                    <SelectContent>
                      {timeSlots.map(time => (
                        <SelectItem key={time} value={time}>{time}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="end-time">End Time</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select end time" />
                    </SelectTrigger>
                    <SelectContent>
                      {timeSlots.map(time => (
                        <SelectItem key={time} value={time}>{time}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label htmlFor="mode">Teaching Mode</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select mode" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="online">Online Only</SelectItem>
                    <SelectItem value="offline">Offline Only</SelectItem>
                    <SelectItem value="both">Both Online & Offline</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="location">Location (for offline sessions)</Label>
                <Input 
                  id="location"
                  placeholder="Enter location or room number"
                />
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setShowAddSlot(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setShowAddSlot(false)}>
                  Add Slot
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Select Date</CardTitle>
          </CardHeader>
          <CardContent>
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={setSelectedDate}
              className="rounded-md border"
            />
          </CardContent>
        </Card>

        {/* Time Slots for Selected Date */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>
              Availability for {selectedDate?.toLocaleDateString() || "Select a date"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {getSelectedDateSlots().length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <Clock className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No availability slots for this date</p>
                  <Button 
                    variant="outline" 
                    className="mt-2"
                    onClick={() => setShowAddSlot(true)}
                  >
                    Add Time Slot
                  </Button>
                </div>
              ) : (
                getSelectedDateSlots().map((slot) => (
                  <div 
                    key={slot.id} 
                    className={`p-4 rounded-lg border ${
                      slot.isBooked ? 'bg-muted/50' : 'bg-background'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="text-lg font-semibold">
                          {slot.startTime} - {slot.endTime}
                        </div>
                        <Badge className={getModeColor(slot.mode)}>
                          <div className="flex items-center gap-1">
                            {getModeIcon(slot.mode)}
                            {slot.mode === "both" ? "Online/Offline" : 
                             slot.mode === "online" ? "Online" : "Offline"}
                          </div>
                        </Badge>
                        {slot.mode !== "online" && slot.location && (
                          <span className="text-sm text-muted-foreground">
                            📍 {slot.location}
                          </span>
                        )}
                      </div>
                      
                      <div className="flex items-center gap-2">
                        {slot.isBooked ? (
                          <Badge variant="secondary">
                            Booked - {slot.bookedBy}
                          </Badge>
                        ) : (
                          <>
                            <Button size="sm" variant="outline">
                              <Edit className="h-3 w-3" />
                            </Button>
                            <Button size="sm" variant="outline" className="text-destructive">
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Weekly Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Weekly Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-7 gap-4">
            {weekDays.map((day) => (
              <div key={day} className="text-center">
                <h4 className="font-medium mb-2">{day.slice(0, 3)}</h4>
                <div className="space-y-1">
                  {/* Mock slots for each day */}
                  <div className="h-6 bg-primary/20 rounded text-xs flex items-center justify-center">
                    9-10
                  </div>
                  <div className="h-6 bg-muted rounded text-xs flex items-center justify-center">
                    10-11
                  </div>
                  <div className="h-6 bg-primary/20 rounded text-xs flex items-center justify-center">
                    2-3
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};