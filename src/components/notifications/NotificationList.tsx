import React from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Calendar,
  UserCheck,
  Briefcase,
  AlertCircle,
  Star,
  Eye,
  Trash2,
  ExternalLink
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Notification {
  id: number;
  type: string;
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  icon: any;
  relatedId: string | null;
}

interface NotificationListProps {
  notifications: Notification[];
  selectedItems: number[];
  onSelectionChange: (items: number[]) => void;
  onMarkAsRead: (ids: number[]) => void;
  onDelete: (ids: number[]) => void;
}

export const NotificationList: React.FC<NotificationListProps> = ({
  notifications,
  selectedItems,
  onSelectionChange,
  onMarkAsRead,
  onDelete
}) => {
  const { toast } = useToast();

  const handleItemSelect = (id: number, checked: boolean) => {
    if (checked) {
      onSelectionChange([...selectedItems, id]);
    } else {
      onSelectionChange(selectedItems.filter(item => item !== id));
    }
  };

  const handleNotificationClick = (notification: Notification) => {
    if (!notification.isRead) {
      onMarkAsRead([notification.id]);
    }

    // Navigate based on type
    if (notification.relatedId) {
      toast({
        title: "Opening details",
        description: `Opening ${notification.type} details...`,
      });
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "booking":
        return "bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400";
      case "job":
        return "bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400";
      case "system":
        return "bg-purple-100 text-purple-700 dark:bg-purple-900/20 dark:text-purple-400";
      case "review":
        return "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400";
      case "alert":
        return "bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400";
      default:
        return "bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400";
    }
  };

  if (notifications.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <Calendar className="h-12 w-12 text-muted-foreground mb-4" />
        <h3 className="text-lg font-semibold mb-2">No notifications</h3>
        <p className="text-muted-foreground">You're all caught up!</p>
      </div>
    );
  }

  return (
    <ScrollArea className="h-[600px]">
      <div className="space-y-1 p-4">
        {notifications.map((notification) => {
          const IconComponent = notification.icon;
          const isSelected = selectedItems.includes(notification.id);
          
          return (
            <div
              key={notification.id}
              className={`p-4 rounded-lg border transition-all duration-200 hover:bg-muted/50 cursor-pointer ${
                !notification.isRead 
                  ? "bg-primary/5 border-primary/20" 
                  : "bg-background border-border"
              } ${isSelected ? "ring-2 ring-primary" : ""}`}
            >
              <div className="flex items-start gap-3">
                <Checkbox
                  checked={isSelected}
                  onCheckedChange={(checked) => handleItemSelect(notification.id, checked as boolean)}
                  onClick={(e) => e.stopPropagation()}
                />
                
                <div className={`p-2 rounded-full ${getTypeColor(notification.type)}`}>
                  <IconComponent className="h-4 w-4" />
                </div>
                
                <div 
                  className="flex-1 min-w-0 cursor-pointer"
                  onClick={() => handleNotificationClick(notification)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className={`font-medium text-sm ${!notification.isRead ? "font-semibold" : ""}`}>
                          {notification.title}
                        </h4>
                        {!notification.isRead && (
                          <div className="h-2 w-2 bg-primary rounded-full animate-pulse"></div>
                        )}
                        <Badge variant="secondary" className="text-xs capitalize">
                          {notification.type}
                        </Badge>
                      </div>
                      
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                        {notification.message}
                      </p>
                      
                      <span className="text-xs text-muted-foreground">
                        {notification.timestamp}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-1 ml-2" onClick={(e) => e.stopPropagation()}>
                      {!notification.isRead && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onMarkAsRead([notification.id])}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                      )}
                      
                      {notification.relatedId && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleNotificationClick(notification)}
                        >
                          <ExternalLink className="h-4 w-4" />
                        </Button>
                      )}
                      
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onDelete([notification.id])}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </ScrollArea>
  );
};