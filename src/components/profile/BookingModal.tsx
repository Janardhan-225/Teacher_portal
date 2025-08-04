import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { CalendarDays, Clock, Video, Users, CreditCard, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { useToast } from "@/hooks/use-toast";

interface BookingModalProps {
  open: boolean;
  onClose: () => void;
  teacher: {
    id: string;
    name: string;
    avatar: string;
    pricePerHour: number;
    subjects: string[];
  };
}

export const BookingModal = ({ open, onClose, teacher }: BookingModalProps) => {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedMode, setSelectedMode] = useState("");
  const [selectedPackage, setSelectedPackage] = useState("single");
  const [notes, setNotes] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const availableTimes = [
    "09:00", "10:00", "11:00", "14:00", "15:00", "16:00", "17:00", "19:00", "20:00"
  ];

  const packages = [
    { id: "single", name: "Single Session", sessions: 1, price: teacher.pricePerHour },
    { id: "trial", name: "Trial Package", sessions: 1, price: teacher.pricePerHour - 10, description: "First-time students only" },
    { id: "weekly", name: "Weekly Package", sessions: 4, price: teacher.pricePerHour * 4 * 0.9, description: "10% discount" },
    { id: "monthly", name: "Monthly Package", sessions: 8, price: teacher.pricePerHour * 8 * 0.85, description: "15% discount" }
  ];

  const selectedPackageInfo = packages.find(pkg => pkg.id === selectedPackage);

  const handleBooking = async () => {
    if (!selectedDate || !selectedTime || !selectedMode) {
      toast({
        title: "Missing Information",
        description: "Please select date, time, and session mode.",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);

    // Simulate booking API call
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast({
        title: "Booking Confirmed!",
        description: `Your session with ${teacher.name} is scheduled for ${format(selectedDate, "MMMM d, yyyy")} at ${selectedTime}.`,
      });
      
      onClose();
      
      // Reset form
      setSelectedDate(undefined);
      setSelectedTime("");
      setSelectedMode("");
      setSelectedPackage("single");
      setNotes("");
    } catch (error) {
      toast({
        title: "Booking Failed",
        description: "Something went wrong. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <CalendarDays className="w-5 h-5 text-primary" />
            Book a Session with {teacher.name}
          </DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column - Booking Form */}
          <div className="space-y-6">
            {/* Package Selection */}
            <div className="space-y-3">
              <Label className="text-base font-semibold">Select Package</Label>
              <div className="grid grid-cols-1 gap-3">
                {packages.map((pkg) => (
                  <div
                    key={pkg.id}
                    className={cn(
                      "p-3 border rounded-lg cursor-pointer transition-all",
                      selectedPackage === pkg.id
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    )}
                    onClick={() => setSelectedPackage(pkg.id)}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">{pkg.name}</div>
                        {pkg.description && (
                          <div className="text-sm text-muted-foreground">{pkg.description}</div>
                        )}
                      </div>
                      <div className="text-right">
                        <div className="font-bold">${pkg.price}</div>
                        {pkg.sessions > 1 && (
                          <div className="text-xs text-muted-foreground">
                            ${Math.round(pkg.price / pkg.sessions)}/session
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Date Selection */}
            <div className="space-y-3">
              <Label className="text-base font-semibold">Select Date</Label>
              <div className="flex justify-center">
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  className={cn("p-3 pointer-events-auto border rounded-lg")}
                  disabled={(date) => {
                    const today = new Date();
                    today.setHours(0, 0, 0, 0);
                    return date < today;
                  }}
                />
              </div>
            </div>

            {/* Time Selection */}
            <div className="space-y-3">
              <Label className="text-base font-semibold">Select Time</Label>
              <div className="grid grid-cols-3 gap-2">
                {availableTimes.map((time) => (
                  <Button
                    key={time}
                    variant={selectedTime === time ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedTime(time)}
                    className="justify-center"
                  >
                    <Clock className="w-4 h-4 mr-1" />
                    {time}
                  </Button>
                ))}
              </div>
            </div>

            {/* Session Mode */}
            <div className="space-y-3">
              <Label className="text-base font-semibold">Session Mode</Label>
              <Select value={selectedMode} onValueChange={setSelectedMode}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose session type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="online">
                    <div className="flex items-center gap-2">
                      <Video className="w-4 h-4" />
                      Online Session
                    </div>
                  </SelectItem>
                  <SelectItem value="offline">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      In-Person Session
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Notes */}
            <div className="space-y-3">
              <Label className="text-base font-semibold">Special Notes (Optional)</Label>
              <Textarea
                placeholder="Any specific topics you'd like to focus on or questions you have..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
              />
            </div>
          </div>

          {/* Right Column - Summary */}
          <div className="space-y-6">
            {/* Booking Summary */}
            <div className="bg-muted/50 rounded-lg p-4 space-y-4">
              <h3 className="font-semibold text-lg">Booking Summary</h3>
              
              {selectedDate && (
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Date:</span>
                  <span className="font-medium">{format(selectedDate, "MMMM d, yyyy")}</span>
                </div>
              )}
              
              {selectedTime && (
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Time:</span>
                  <span className="font-medium">{selectedTime}</span>
                </div>
              )}
              
              {selectedMode && (
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Mode:</span>
                  <Badge variant="outline">
                    {selectedMode === "online" ? (
                      <><Video className="w-3 h-3 mr-1" />Online</>
                    ) : (
                      <><Users className="w-3 h-3 mr-1" />In-Person</>
                    )}
                  </Badge>
                </div>
              )}
              
              {selectedPackageInfo && (
                <>
                  <Separator />
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Package:</span>
                      <span className="font-medium">{selectedPackageInfo.name}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Sessions:</span>
                      <span className="font-medium">{selectedPackageInfo.sessions}</span>
                    </div>
                    <div className="flex items-center justify-between text-lg">
                      <span className="font-semibold">Total:</span>
                      <span className="font-bold text-primary">${selectedPackageInfo.price}</span>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Teacher Info */}
            <div className="bg-card border rounded-lg p-4 space-y-3">
              <h3 className="font-semibold">Your Teacher</h3>
              <div className="flex items-center gap-3">
                <img
                  src={teacher.avatar}
                  alt={teacher.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-medium">{teacher.name}</div>
                  <div className="text-sm text-muted-foreground">
                    {teacher.subjects.join(", ")}
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Info */}
            <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 space-y-2">
              <div className="flex items-center gap-2 text-primary">
                <CreditCard className="w-4 h-4" />
                <span className="font-medium">Payment Information</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Payment will be processed securely after booking confirmation. 
                You can cancel up to 24 hours before your session for a full refund.
              </p>
            </div>

            {/* Book Button */}
            <Button
              onClick={handleBooking}
              disabled={!selectedDate || !selectedTime || !selectedMode || isLoading}
              className="w-full btn-hero h-12"
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-current border-t-transparent animate-spin rounded-full" />
                  Processing...
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5" />
                  Confirm Booking - ${selectedPackageInfo?.price || 0}
                </div>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};