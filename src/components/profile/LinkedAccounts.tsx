import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  Link,
  Chrome,
  Mail,
  Github,
  Twitter,
  Linkedin,
  CheckCircle,
  ExternalLink,
  Unlink
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface LinkedAccountsProps {
  userInfo: any;
}

export const LinkedAccounts: React.FC<LinkedAccountsProps> = () => {
  const [accounts, setAccounts] = useState([
    {
      id: 1,
      provider: "Google",
      email: "sarah.chen@gmail.com",
      connected: true,
      icon: Chrome,
      color: "text-red-500",
      lastSync: "2 hours ago"
    },
    {
      id: 2,
      provider: "Microsoft",
      email: "sarah.chen@outlook.com",
      connected: true,
      icon: Mail,
      color: "text-blue-500",
      lastSync: "1 day ago"
    },
    {
      id: 3,
      provider: "GitHub",
      email: "",
      connected: false,
      icon: Github,
      color: "text-gray-700",
      lastSync: ""
    },
    {
      id: 4,
      provider: "LinkedIn",
      email: "",
      connected: false,
      icon: Linkedin,
      color: "text-blue-600",
      lastSync: ""
    },
    {
      id: 5,
      provider: "Twitter",
      email: "",
      connected: false,
      icon: Twitter,
      color: "text-blue-400",
      lastSync: ""
    }
  ]);

  const [syncSettings, setSyncSettings] = useState({
    autoSync: true,
    syncContacts: false,
    syncCalendar: true,
    syncFiles: false
  });

  const { toast } = useToast();

  const handleConnect = (accountId: number) => {
    setAccounts(prev => 
      prev.map(account => 
        account.id === accountId 
          ? { ...account, connected: true, email: `user@${account.provider.toLowerCase()}.com`, lastSync: "Just now" }
          : account
      )
    );
    
    const account = accounts.find(a => a.id === accountId);
    toast({
      title: "Account connected",
      description: `Successfully connected your ${account?.provider} account`,
    });
  };

  const handleDisconnect = (accountId: number) => {
    setAccounts(prev => 
      prev.map(account => 
        account.id === accountId 
          ? { ...account, connected: false, email: "", lastSync: "" }
          : account
      )
    );
    
    const account = accounts.find(a => a.id === accountId);
    toast({
      title: "Account disconnected",
      description: `Disconnected your ${account?.provider} account`,
    });
  };

  const handleSyncSettingChange = (setting: string, value: boolean) => {
    setSyncSettings(prev => ({ ...prev, [setting]: value }));
    toast({
      title: "Sync settings updated",
      description: `${setting} has been ${value ? 'enabled' : 'disabled'}`,
    });
  };

  return (
    <div className="space-y-6">
      {/* Connected Accounts */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Link className="h-5 w-5" />
            Connected Accounts
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {accounts.map((account) => {
              const IconComponent = account.icon;
              return (
                <div key={account.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <IconComponent className={`h-5 w-5 ${account.color}`} />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{account.provider}</span>
                        {account.connected && (
                          <Badge variant="secondary" className="bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Connected
                          </Badge>
                        )}
                      </div>
                      {account.connected ? (
                        <div>
                          <p className="text-sm text-muted-foreground">{account.email}</p>
                          <p className="text-xs text-muted-foreground">Last sync: {account.lastSync}</p>
                        </div>
                      ) : (
                        <p className="text-sm text-muted-foreground">
                          Connect your {account.provider} account for easier sign-in
                        </p>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {account.connected ? (
                      <>
                        <Button variant="outline" size="sm">
                          <ExternalLink className="h-4 w-4 mr-2" />
                          Manage
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDisconnect(account.id)}
                        >
                          <Unlink className="h-4 w-4 mr-2" />
                          Disconnect
                        </Button>
                      </>
                    ) : (
                      <Button size="sm" onClick={() => handleConnect(account.id)}>
                        Connect
                      </Button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Sync Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Sync Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="auto-sync" className="text-sm font-medium">
                Automatic Sync
              </Label>
              <p className="text-xs text-muted-foreground">
                Automatically sync data from connected accounts
              </p>
            </div>
            <Switch
              id="auto-sync"
              checked={syncSettings.autoSync}
              onCheckedChange={(checked) => handleSyncSettingChange('autoSync', checked)}
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="sync-contacts" className="text-sm font-medium">
                Sync Contacts
              </Label>
              <p className="text-xs text-muted-foreground">
                Import contacts from connected accounts
              </p>
            </div>
            <Switch
              id="sync-contacts"
              checked={syncSettings.syncContacts}
              onCheckedChange={(checked) => handleSyncSettingChange('syncContacts', checked)}
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="sync-calendar" className="text-sm font-medium">
                Sync Calendar
              </Label>
              <p className="text-xs text-muted-foreground">
                Sync calendar events and availability
              </p>
            </div>
            <Switch
              id="sync-calendar"
              checked={syncSettings.syncCalendar}
              onCheckedChange={(checked) => handleSyncSettingChange('syncCalendar', checked)}
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="sync-files" className="text-sm font-medium">
                Sync Files
              </Label>
              <p className="text-xs text-muted-foreground">
                Access files from cloud storage accounts
              </p>
            </div>
            <Switch
              id="sync-files"
              checked={syncSettings.syncFiles}
              onCheckedChange={(checked) => handleSyncSettingChange('syncFiles', checked)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Data Privacy */}
      <Card>
        <CardHeader>
          <CardTitle>Data Privacy</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
              <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">
                How we use your connected accounts
              </h4>
              <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
                <li>• We only access data you explicitly grant permission for</li>
                <li>• Your credentials are securely encrypted and never stored</li>
                <li>• You can revoke access at any time</li>
                <li>• Data is only used to improve your TeachHub experience</li>
              </ul>
            </div>
            
            <Button variant="outline" className="w-full">
              View Privacy Policy
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};