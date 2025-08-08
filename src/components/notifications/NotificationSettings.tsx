import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Bell,
  Mail,
  Smartphone,
  Calendar,
  MessageSquare,
  Briefcase,
  Star,
  AlertTriangle,
  Moon,
  Volume2
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export const NotificationSettings = () => {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: true,
    inAppNotifications: true,
    bookingReminders: true,
    jobUpdates: true,
    messageNotifications: true,
    reviewNotifications: true,
    systemAlerts: true,
    quietHours: false,
    quietStart: "22:00",
    quietEnd: "08:00",
    soundEnabled: true,
    frequency: "instant"
  });

  const { toast } = useToast();

  const handleSettingChange = (key: string, value: boolean | string) => {
    setSettings(prev => ({ ...prev, [key]: value }));
    toast({
      title: "Settings updated",
      description: "Your notification preferences have been saved",
    });
  };

  const notificationTypes = [
    {
      id: "bookingReminders",
      title: "Booking Reminders",
      description: "Get notified about upcoming sessions and bookings",
      icon: Calendar,
      enabled: settings.bookingReminders
    },
    {
      id: "jobUpdates",
      title: "Job Updates",
      description: "Notifications about job applications and opportunities",
      icon: Briefcase,
      enabled: settings.jobUpdates
    },
    {
      id: "messageNotifications",
      title: "Messages",
      description: "New messages from teachers, students, or institutes",
      icon: MessageSquare,
      enabled: settings.messageNotifications
    },
    {
      id: "reviewNotifications",
      title: "Reviews & Ratings",
      description: "When someone leaves a review or rating",
      icon: Star,
      enabled: settings.reviewNotifications
    },
    {
      id: "systemAlerts",
      title: "System Alerts",
      description: "Important platform updates and security notices",
      icon: AlertTriangle,
      enabled: settings.systemAlerts
    }
  ];

  return (
    <Card className="h-fit">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bell className="h-5 w-5" />
          Notification Settings
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Delivery Methods */}
        <div>
          <h4 className="font-medium mb-3">Delivery Methods</h4>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <Label htmlFor="email-notifications">Email</Label>
              </div>
              <Switch
                id="email-notifications"
                checked={settings.emailNotifications}
                onCheckedChange={(checked) => handleSettingChange("emailNotifications", checked)}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Smartphone className="h-4 w-4 text-muted-foreground" />
                <Label htmlFor="push-notifications">Push Notifications</Label>
              </div>
              <Switch
                id="push-notifications"
                checked={settings.pushNotifications}
                onCheckedChange={(checked) => handleSettingChange("pushNotifications", checked)}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bell className="h-4 w-4 text-muted-foreground" />
                <Label htmlFor="in-app-notifications">In-App</Label>
              </div>
              <Switch
                id="in-app-notifications"
                checked={settings.inAppNotifications}
                onCheckedChange={(checked) => handleSettingChange("inAppNotifications", checked)}
              />
            </div>
          </div>
        </div>

        <Separator />

        {/* Notification Types */}
        <div>
          <h4 className="font-medium mb-3">Notification Types</h4>
          <div className="space-y-4">
            {notificationTypes.map((type) => {
              const IconComponent = type.icon;
              return (
                <div key={type.id} className="flex items-start justify-between">
                  <div className="flex items-start gap-3 flex-1">
                    <IconComponent className="h-4 w-4 text-muted-foreground mt-0.5" />
                    <div className="flex-1">
                      <Label htmlFor={type.id} className="text-sm font-medium">
                        {type.title}
                      </Label>
                      <p className="text-xs text-muted-foreground mt-1">
                        {type.description}
                      </p>
                    </div>
                  </div>
                  <Switch
                    id={type.id}
                    checked={type.enabled}
                    onCheckedChange={(checked) => handleSettingChange(type.id, checked)}
                  />
                </div>
              );
            })}
          </div>
        </div>

        <Separator />

        {/* Frequency & Timing */}
        <div>
          <h4 className="font-medium mb-3">Frequency & Timing</h4>
          <div className="space-y-4">
            <div>
              <Label className="text-sm">Notification Frequency</Label>
              <Select
                value={settings.frequency}
                onValueChange={(value) => handleSettingChange("frequency", value)}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="instant">Instant</SelectItem>
                  <SelectItem value="hourly">Hourly Digest</SelectItem>
                  <SelectItem value="daily">Daily Digest</SelectItem>
                  <SelectItem value="weekly">Weekly Summary</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Moon className="h-4 w-4 text-muted-foreground" />
                  <Label htmlFor="quiet-hours">Quiet Hours</Label>
                </div>
                <Switch
                  id="quiet-hours"
                  checked={settings.quietHours}
                  onCheckedChange={(checked) => handleSettingChange("quietHours", checked)}
                />
              </div>

              {settings.quietHours && (
                <div className="grid grid-cols-2 gap-2 pl-6">
                  <div>
                    <Label className="text-xs">From</Label>
                    <Select
                      value={settings.quietStart}
                      onValueChange={(value) => handleSettingChange("quietStart", value)}
                    >
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="20:00">8:00 PM</SelectItem>
                        <SelectItem value="21:00">9:00 PM</SelectItem>
                        <SelectItem value="22:00">10:00 PM</SelectItem>
                        <SelectItem value="23:00">11:00 PM</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label className="text-xs">To</Label>
                    <Select
                      value={settings.quietEnd}
                      onValueChange={(value) => handleSettingChange("quietEnd", value)}
                    >
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="06:00">6:00 AM</SelectItem>
                        <SelectItem value="07:00">7:00 AM</SelectItem>
                        <SelectItem value="08:00">8:00 AM</SelectItem>
                        <SelectItem value="09:00">9:00 AM</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Volume2 className="h-4 w-4 text-muted-foreground" />
                <Label htmlFor="sound-enabled">Notification Sounds</Label>
              </div>
              <Switch
                id="sound-enabled"
                checked={settings.soundEnabled}
                onCheckedChange={(checked) => handleSettingChange("soundEnabled", checked)}
              />
            </div>
          </div>
        </div>

        <Separator />

        <div className="flex gap-2">
          <Button className="flex-1" onClick={() => {
            toast({
              title: "Settings saved",
              description: "All notification preferences have been updated",
            });
          }}>
            Save Changes
          </Button>
          <Button variant="outline" onClick={() => {
            setSettings({
              emailNotifications: true,
              pushNotifications: true,
              inAppNotifications: true,
              bookingReminders: true,
              jobUpdates: true,
              messageNotifications: true,
              reviewNotifications: true,
              systemAlerts: true,
              quietHours: false,
              quietStart: "22:00",
              quietEnd: "08:00",
              soundEnabled: true,
              frequency: "instant"
            });
            toast({
              title: "Settings reset",
              description: "All settings have been reset to defaults",
            });
          }}>
            Reset
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};