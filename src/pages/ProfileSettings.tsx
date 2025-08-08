import React, { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  User,
  Shield,
  Bell,
  CreditCard,
  Link,
  Settings,
  AlertTriangle,
  Camera,
  Mail,
  Phone
} from "lucide-react";
import { PersonalDetails } from "@/components/profile/PersonalDetails";
import { SecuritySettings } from "@/components/profile/SecuritySettings";
import { NotificationSettings } from "@/components/notifications/NotificationSettings";
import { PaymentMethods } from "@/components/profile/PaymentMethods";
import { LinkedAccounts } from "@/components/profile/LinkedAccounts";
import { UserPreferences } from "@/components/profile/UserPreferences";
import { DangerZone } from "@/components/profile/DangerZone";
import { useToast } from "@/hooks/use-toast";

export const ProfileSettings = () => {
  const [activeTab, setActiveTab] = useState("personal");
  const [userInfo] = useState({
    name: "Dr. Sarah Chen",
    email: "sarah.chen@email.com",
    role: "Teacher",
    avatar: "/placeholder.svg",
    bio: "Experienced mathematics teacher with 10+ years of experience in calculus and algebra.",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    joinDate: "March 2023",
    verified: true
  });
  
  const { toast } = useToast();

  const handleAvatarUpload = () => {
    toast({
      title: "Avatar upload",
      description: "Avatar upload functionality would be implemented here",
    });
  };

  const profileTabs = [
    {
      id: "personal",
      label: "Personal Details",
      icon: User,
      component: PersonalDetails
    },
    {
      id: "security",
      label: "Security",
      icon: Shield,
      component: SecuritySettings
    },
    {
      id: "notifications",
      label: "Notifications",
      icon: Bell,
      component: NotificationSettings
    },
    {
      id: "payment",
      label: "Payment Methods",
      icon: CreditCard,
      component: PaymentMethods
    },
    {
      id: "linked",
      label: "Linked Accounts",
      icon: Link,
      component: LinkedAccounts
    },
    {
      id: "preferences",
      label: "Preferences",
      icon: Settings,
      component: UserPreferences
    },
    {
      id: "danger",
      label: "Danger Zone",
      icon: AlertTriangle,
      component: DangerZone
    }
  ];

  const getTabIcon = (tabId: string, isActive: boolean) => {
    const tab = profileTabs.find(t => t.id === tabId);
    if (!tab) return null;
    const IconComponent = tab.icon;
    return <IconComponent className={`h-4 w-4 ${isActive ? 'text-primary' : 'text-muted-foreground'}`} />;
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-6 max-w-6xl">
        <div className="space-y-6 animate-fade-in">
          {/* Profile Header */}
          <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-transparent rounded-2xl p-6 border">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              <div className="relative">
                <Avatar className="h-24 w-24 ring-4 ring-background shadow-lg">
                  <AvatarImage src={userInfo.avatar} alt={userInfo.name} />
                  <AvatarFallback className="text-lg font-semibold">
                    {userInfo.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <Button
                  size="sm"
                  className="absolute -bottom-2 -right-2 rounded-full h-8 w-8 p-0"
                  onClick={handleAvatarUpload}
                >
                  <Camera className="h-4 w-4" />
                </Button>
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-2xl font-bold">{userInfo.name}</h1>
                  {userInfo.verified && (
                    <Badge variant="secondary" className="bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400">
                      Verified
                    </Badge>
                  )}
                  <Badge variant="outline" className="capitalize">
                    {userInfo.role}
                  </Badge>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-2 text-sm text-muted-foreground mb-3">
                  <div className="flex items-center gap-1">
                    <Mail className="h-4 w-4" />
                    {userInfo.email}
                  </div>
                  <div className="flex items-center gap-1">
                    <Phone className="h-4 w-4" />
                    {userInfo.phone}
                  </div>
                </div>
                
                <p className="text-sm text-muted-foreground max-w-2xl">
                  {userInfo.bio}
                </p>
                
                <div className="mt-3 text-xs text-muted-foreground">
                  Member since {userInfo.joinDate}
                </div>
              </div>
            </div>
          </div>

          {/* Settings Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid grid-cols-3 lg:grid-cols-7 w-full h-auto">
              {profileTabs.map((tab) => (
                <TabsTrigger
                  key={tab.id}
                  value={tab.id}
                  className={`flex flex-col gap-1 p-3 h-auto data-[state=active]:bg-primary data-[state=active]:text-primary-foreground ${
                    tab.id === 'danger' ? 'text-destructive data-[state=active]:bg-destructive' : ''
                  }`}
                >
                  {getTabIcon(tab.id, activeTab === tab.id)}
                  <span className="text-xs font-medium hidden sm:block">{tab.label}</span>
                </TabsTrigger>
              ))}
            </TabsList>

            {profileTabs.map((tab) => {
              const ComponentToRender = tab.component;
              return (
                <TabsContent key={tab.id} value={tab.id} className="space-y-6">
                  <div className="flex items-center gap-2 mb-4">
                    {getTabIcon(tab.id, true)}
                    <h2 className="text-xl font-semibold">{tab.label}</h2>
                  </div>
                  <ComponentToRender userInfo={userInfo} />
                </TabsContent>
              );
            })}
          </Tabs>
        </div>
      </div>
    </div>
  );
};