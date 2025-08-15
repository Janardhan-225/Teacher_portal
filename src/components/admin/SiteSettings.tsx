import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { FeatureFlag, SiteSettings } from '@/lib/types';

const mockSiteSettings: SiteSettings = {
  setting_id: 'site_settings_1',
  theme: 'light',
  featureFlags: [
    { flag_id: 'ff_1', name: 'New User Onboarding', enabled: true, description: 'Enables the new user onboarding flow.' },
    { flag_id: 'ff_2', name: 'Teacher Payouts', enabled: false, description: 'Enables direct payouts for teachers.' },
    { flag_id: 'ff_3', name: 'Job Board AI Matching', enabled: true, description: 'Activates AI matching for job applications.' },
  ],
  notificationSettings: {
    email: true,
    sms: false,
    push: true,
  },
  integrations: {
    stripe: { enabled: true, apiKey: 'sk_test_*****' },
    zoom: { enabled: false, apiKey: 'zoom_api_*****' },
  },
  maintenanceMode: false,
};

const SiteSettingsComponent: React.FC = () => {
  const [settings, setSettings] = useState<SiteSettings>(mockSiteSettings);

  const handleThemeChange = (value: 'light' | 'dark') => {
    setSettings(prev => ({ ...prev, theme: value }));
  };

  const handleFeatureFlagToggle = (flagId: string, enabled: boolean) => {
    setSettings(prev => ({
      ...prev,
      featureFlags: prev.featureFlags.map(flag =>
        flag.flag_id === flagId ? { ...flag, enabled } : flag
      ),
    }));
  };

  const handleMaintenanceModeToggle = (checked: boolean) => {
    setSettings(prev => ({ ...prev, maintenanceMode: checked }));
  };

  const handleSaveSettings = () => {
    console.log('Saving settings:', settings);
    // Implement actual API call to save settings
    alert('Settings saved successfully!');
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold mb-4">Site Settings</h2>

      {/* General Settings */}
      <Card>
        <CardHeader>
          <CardTitle>General Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="site-name" className="mb-2 block">Site Name</Label>
            <Input 
              id="site-name" 
              defaultValue="TeachHire Flow" 
              className="transition-all duration-200 ease-in-out focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
              onFocus={(e) => e.target.classList.add('bg-yellow-100', 'dark:bg-yellow-900', 'bg-opacity-20')} // Highlight on focus
              onBlur={(e) => e.target.classList.remove('bg-yellow-100', 'dark:bg-yellow-900', 'bg-opacity-20')} // Remove highlight on blur
            />
          </div>
          <div>
            <Label htmlFor="theme-select" className="mb-2 block">Theme</Label>
            <Select value={settings.theme} onValueChange={handleThemeChange}>
              <SelectTrigger className="w-[180px] transition-all duration-200 ease-in-out focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50">
                <SelectValue placeholder="Select a theme" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="light">Light</SelectItem>
                <SelectItem value="dark">Dark</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center space-x-2">
            <Switch
              id="maintenance-mode"
              checked={settings.maintenanceMode}
              onCheckedChange={handleMaintenanceModeToggle}
              className="transition-all duration-200 ease-in-out data-[state=checked]:bg-blue-500 data-[state=unchecked]:bg-gray-200"
            />
            <Label htmlFor="maintenance-mode">Maintenance Mode</Label>
          </div>
        </CardContent>
      </Card>

      {/* Feature Flags */}
      <Card>
        <CardHeader>
          <CardTitle>Feature Flags</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {settings.featureFlags.map(flag => (
            <div key={flag.flag_id} className="flex items-center justify-between">
              <div>
                <Label htmlFor={`flag-${flag.flag_id}`} className="block font-medium">{flag.name}</Label>
                <p className="text-sm text-muted-foreground">{flag.description}</p>
              </div>
              <Switch
                id={`flag-${flag.flag_id}`}
                checked={flag.enabled}
                onCheckedChange={(checked) => handleFeatureFlagToggle(flag.flag_id, checked)}
                className="transition-all duration-200 ease-in-out data-[state=checked]:bg-blue-500 data-[state=unchecked]:bg-gray-200"
              />
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Notification Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Notification Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center space-x-2">
            <Switch
              id="email-notifications"
              checked={settings.notificationSettings.email}
              onCheckedChange={(checked) => setSettings(prev => ({ ...prev, notificationSettings: { ...prev.notificationSettings, email: checked } }))}
              className="transition-all duration-200 ease-in-out data-[state=checked]:bg-blue-500 data-[state=unchecked]:bg-gray-200"
            />
            <Label htmlFor="email-notifications">Email Notifications</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Switch
              id="sms-notifications"
              checked={settings.notificationSettings.sms}
              onCheckedChange={(checked) => setSettings(prev => ({ ...prev, notificationSettings: { ...prev.notificationSettings, sms: checked } }))}
              className="transition-all duration-200 ease-in-out data-[state=checked]:bg-blue-500 data-[state=unchecked]:bg-gray-200"
            />
            <Label htmlFor="sms-notifications">SMS Notifications</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Switch
              id="push-notifications"
              checked={settings.notificationSettings.push}
              onCheckedChange={(checked) => setSettings(prev => ({ ...prev, notificationSettings: { ...prev.notificationSettings, push: checked } }))}
              className="transition-all duration-200 ease-in-out data-[state=checked]:bg-blue-500 data-[state=unchecked]:bg-gray-200"
            />
            <Label htmlFor="push-notifications">Push Notifications</Label>
          </div>
        </CardContent>
      </Card>

      {/* Integrations */}
      <Card>
        <CardHeader>
          <CardTitle>Integrations</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label className="block font-medium">Stripe</Label>
              <p className="text-sm text-muted-foreground">Payment gateway integration.</p>
            </div>
            <Switch
              checked={settings.integrations.stripe.enabled}
              onCheckedChange={(checked) => setSettings(prev => ({ ...prev, integrations: { ...prev.integrations, stripe: { ...prev.integrations.stripe, enabled: checked } } }))}
              className="transition-all duration-200 ease-in-out data-[state=checked]:bg-blue-500 data-[state=unchecked]:bg-gray-200"
            />
          </div>
          {settings.integrations.stripe.enabled && (
            <div>
              <Label htmlFor="stripe-api-key" className="mb-2 block">Stripe API Key</Label>
              <Input 
                id="stripe-api-key"
                type="password"
                defaultValue={settings.integrations.stripe.apiKey}
                onChange={(e) => setSettings(prev => ({ ...prev, integrations: { ...prev.integrations, stripe: { ...prev.integrations.stripe, apiKey: e.target.value } } }))}
                className="transition-all duration-200 ease-in-out focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
                onFocus={(e) => e.target.classList.add('bg-yellow-100', 'dark:bg-yellow-900', 'bg-opacity-20')}
                onBlur={(e) => e.target.classList.remove('bg-yellow-100', 'dark:bg-yellow-900', 'bg-opacity-20')}
              />
            </div>
          )}
          <div className="flex items-center justify-between">
            <div>
              <Label className="block font-medium">Zoom</Label>
              <p className="text-sm text-muted-foreground">Video conferencing integration.</p>
            </div>
            <Switch
              checked={settings.integrations.zoom.enabled}
              onCheckedChange={(checked) => setSettings(prev => ({ ...prev, integrations: { ...prev.integrations, zoom: { ...prev.integrations.zoom, enabled: checked } } }))}
              className="transition-all duration-200 ease-in-out data-[state=checked]:bg-blue-500 data-[state=unchecked]:bg-gray-200"
            />
          </div>
          {settings.integrations.zoom.enabled && (
            <div>
              <Label htmlFor="zoom-api-key" className="mb-2 block">Zoom API Key</Label>
              <Input 
                id="zoom-api-key"
                type="password"
                defaultValue={settings.integrations.zoom.apiKey}
                onChange={(e) => setSettings(prev => ({ ...prev, integrations: { ...prev.integrations, zoom: { ...prev.integrations.zoom, apiKey: e.target.value } } }))}
                className="transition-all duration-200 ease-in-out focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
                onFocus={(e) => e.target.classList.add('bg-yellow-100', 'dark:bg-yellow-900', 'bg-opacity-20')}
                onBlur={(e) => e.target.classList.remove('bg-yellow-100', 'dark:bg-yellow-900', 'bg-opacity-20')}
              />
            </div>
          )}
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button onClick={handleSaveSettings}>Save Settings</Button>
      </div>
    </div>
  );
};

export default SiteSettingsComponent;
