import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Bell,
  MessageSquare,
  Search,
  Settings,
  MoreVertical,
  CheckCheck,
  Archive,
  Trash2,
  Calendar,
  UserCheck,
  Briefcase,
  AlertCircle,
  Star
} from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";
import { NotificationList } from "@/components/notifications/NotificationList";
import { MessageCenter } from "@/components/notifications/MessageCenter";
import { NotificationSettings } from "@/components/notifications/NotificationSettings";

export const NotificationsInbox = () => {
  const [activeTab, setActiveTab] = useState("notifications");
  const [searchQuery, setSearchQuery] = useState("");
  const [showSettings, setShowSettings] = useState(false);
  const [selectedItems, setSelectedItems] = useState<number[]>([]);
  const { toast } = useToast();

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: "booking",
      title: "Session Confirmed",
      message: "Your calculus session with Dr. Sarah Chen is confirmed for tomorrow at 3:00 PM",
      timestamp: "5 minutes ago",
      isRead: false,
      icon: Calendar,
      relatedId: "booking_123"
    },
    {
      id: 2,
      type: "job",
      title: "New Job Application",
      message: "Bright Future Academy wants to interview you for Physics Teacher position",
      timestamp: "1 hour ago",
      isRead: false,
      icon: Briefcase,
      relatedId: "job_456"
    },
    {
      id: 3,
      type: "system",
      title: "Profile Verified",
      message: "Your teaching credentials have been successfully verified",
      timestamp: "2 hours ago",
      isRead: true,
      icon: UserCheck,
      relatedId: null
    },
    {
      id: 4,
      type: "review",
      title: "New Review Received",
      message: "Alex Johnson left a 5-star review for your chemistry session",
      timestamp: "1 day ago",
      isRead: true,
      icon: Star,
      relatedId: "review_789"
    },
    {
      id: 5,
      type: "alert",
      title: "Payment Method Expiring",
      message: "Your credit card ending in 1234 expires next month",
      timestamp: "2 days ago",
      isRead: false,
      icon: AlertCircle,
      relatedId: null
    }
  ]);

  const [messages] = useState([
    {
      id: 1,
      name: "Dr. Sarah Chen",
      avatar: "/placeholder.svg",
      lastMessage: "Looking forward to our calculus session tomorrow!",
      timestamp: "10 minutes ago",
      unread: 2,
      online: true,
      type: "teacher" as const
    },
    {
      id: 2,
      name: "Bright Future Academy",
      avatar: "/placeholder.svg",
      lastMessage: "Thank you for your interest in the Physics Teacher position...",
      timestamp: "2 hours ago",
      unread: 1,
      online: false,
      type: "institute" as const
    },
    {
      id: 3,
      name: "Alex Johnson",
      avatar: "/placeholder.svg",
      lastMessage: "Thank you for the amazing chemistry session!",
      timestamp: "1 day ago",
      unread: 0,
      online: true,
      type: "student" as const
    }
  ]);

  const unreadNotifications = notifications.filter(n => !n.isRead).length;
  const unreadMessages = messages.reduce((sum, m) => sum + m.unread, 0);

  const handleMarkAsRead = (ids: number[]) => {
    setNotifications(prev => 
      prev.map(notification => 
        ids.includes(notification.id) 
          ? { ...notification, isRead: true }
          : notification
      )
    );
    setSelectedItems([]);
    toast({
      title: "Marked as read",
      description: `${ids.length} notification(s) marked as read`,
    });
  };

  const handleMarkAllAsRead = () => {
    const unreadIds = notifications.filter(n => !n.isRead).map(n => n.id);
    handleMarkAsRead(unreadIds);
  };

  const handleDelete = (ids: number[]) => {
    setNotifications(prev => prev.filter(n => !ids.includes(n.id)));
    setSelectedItems([]);
    toast({
      title: "Notifications deleted",
      description: `${ids.length} notification(s) deleted`,
    });
  };

  const filteredNotifications = notifications.filter(notification =>
    notification.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    notification.message.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredMessages = messages.filter(message =>
    message.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    message.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-6 max-w-6xl">
        <div className="space-y-6 animate-fade-in">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Notifications & Messages</h1>
              <p className="text-muted-foreground">Stay updated with all your platform activity</p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowSettings(!showSettings)}
            >
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-3">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                      <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="notifications" className="flex items-center gap-2">
                          <Bell className="h-4 w-4" />
                          Notifications
                          {unreadNotifications > 0 && (
                            <Badge variant="destructive" className="h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                              {unreadNotifications}
                            </Badge>
                          )}
                        </TabsTrigger>
                        <TabsTrigger value="messages" className="flex items-center gap-2">
                          <MessageSquare className="h-4 w-4" />
                          Messages
                          {unreadMessages > 0 && (
                            <Badge variant="destructive" className="h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                              {unreadMessages}
                            </Badge>
                          )}
                        </TabsTrigger>
                      </TabsList>
                    </Tabs>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                      <Input
                        placeholder={`Search ${activeTab}...`}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                    
                    {activeTab === "notifications" && (
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={handleMarkAllAsRead}
                          disabled={unreadNotifications === 0}
                        >
                          <CheckCheck className="h-4 w-4 mr-2" />
                          Mark All Read
                        </Button>
                        
                        {selectedItems.length > 0 && (
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="outline" size="sm">
                                <MoreVertical className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => handleMarkAsRead(selectedItems)}>
                                <CheckCheck className="h-4 w-4 mr-2" />
                                Mark as Read
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleDelete(selectedItems)}>
                                <Trash2 className="h-4 w-4 mr-2" />
                                Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        )}
                      </div>
                    )}
                  </div>
                </CardHeader>

                <CardContent className="p-0">
                  <Tabs value={activeTab} className="w-full">
                    <TabsContent value="notifications" className="m-0">
                      <NotificationList
                        notifications={filteredNotifications}
                        selectedItems={selectedItems}
                        onSelectionChange={setSelectedItems}
                        onMarkAsRead={handleMarkAsRead}
                        onDelete={handleDelete}
                      />
                    </TabsContent>
                    
                    <TabsContent value="messages" className="m-0">
                      <MessageCenter messages={filteredMessages} />
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            </div>

            {showSettings && (
              <div className="lg:col-span-1">
                <NotificationSettings />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};