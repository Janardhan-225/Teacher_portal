import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  User, 
  Bell, 
  CreditCard, 
  Shield, 
  BookOpen,
  Upload,
  Check,
  X,
  Plus
} from "lucide-react";

export const TeacherSettings = () => {
  const teachingSubjects = ["Mathematics", "Physics", "Chemistry"];
  const availableSubjects = ["Biology", "Computer Science", "Statistics", "Calculus"];
  
  const certificates = [
    { id: 1, name: "Master's in Mathematics", status: "verified", file: "masters-cert.pdf" },
    { id: 2, name: "Teaching License", status: "verified", file: "teaching-license.pdf" },
    { id: 3, name: "Physics Certification", status: "pending", file: "physics-cert.pdf" }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Settings</h1>
          <p className="text-muted-foreground">Manage your profile and account preferences.</p>
        </div>
      </div>

      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="payments">Payments</TabsTrigger>
          <TabsTrigger value="verification">Verification</TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="space-y-6">
          {/* Profile Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Profile Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-6">
                <Avatar className="h-24 w-24">
                  <AvatarImage src="/placeholder.svg" alt="Profile" />
                  <AvatarFallback>PA</AvatarFallback>
                </Avatar>
                <div>
                  <Button variant="outline" className="gap-2">
                    <Upload className="h-4 w-4" />
                    Upload New Photo
                  </Button>
                  <p className="text-sm text-muted-foreground mt-2">
                    JPG, PNG or GIF. Max size 2MB.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName">First Name</Label>
                  <Input id="firstName" defaultValue="Professor" />
                </div>
                <div>
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input id="lastName" defaultValue="Anderson" />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" defaultValue="prof.anderson@email.com" />
                </div>
                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" defaultValue="+1 (555) 123-4567" />
                </div>
              </div>

              <div>
                <Label htmlFor="bio">Bio</Label>
                <Textarea 
                  id="bio" 
                  defaultValue="Experienced mathematics and physics teacher with over 10 years of teaching experience. Passionate about making complex concepts easy to understand."
                  rows={4}
                />
              </div>

              <div>
                <Label htmlFor="hourlyRate">Hourly Rate ($)</Label>
                <Input id="hourlyRate" defaultValue="75" type="number" />
              </div>
            </CardContent>
          </Card>

          {/* Teaching Subjects */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                Teaching Subjects
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Current Subjects</Label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {teachingSubjects.map((subject) => (
                    <Badge key={subject} variant="default" className="gap-1">
                      {subject}
                      <X className="h-3 w-3 cursor-pointer" />
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <Label>Add New Subject</Label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {availableSubjects.map((subject) => (
                    <Badge key={subject} variant="outline" className="gap-1 cursor-pointer">
                      {subject}
                      <Plus className="h-3 w-3" />
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Notification Preferences
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">New Booking Requests</h4>
                  <p className="text-sm text-muted-foreground">Get notified when students book sessions</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Job Application Updates</h4>
                  <p className="text-sm text-muted-foreground">Updates about your job applications</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Payment Notifications</h4>
                  <p className="text-sm text-muted-foreground">When payments are processed</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">New Reviews</h4>
                  <p className="text-sm text-muted-foreground">When students leave reviews</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Session Reminders</h4>
                  <p className="text-sm text-muted-foreground">Reminders before scheduled sessions</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Marketing Emails</h4>
                  <p className="text-sm text-muted-foreground">Promotional emails and updates</p>
                </div>
                <Switch />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payments" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5" />
                Payment Methods
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="border rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <CreditCard className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Bank Account</p>
                      <p className="text-sm text-muted-foreground">****1234</p>
                    </div>
                  </div>
                  <Badge variant="default">Primary</Badge>
                </div>
              </div>

              <Button variant="outline" className="gap-2">
                <Plus className="h-4 w-4" />
                Add Payment Method
              </Button>

              <div className="space-y-4">
                <h4 className="font-medium">Payout Settings</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="payoutFrequency">Payout Frequency</Label>
                    <select className="w-full mt-1 p-2 border rounded-md">
                      <option>Weekly</option>
                      <option>Bi-weekly</option>
                      <option>Monthly</option>
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="minimumPayout">Minimum Payout ($)</Label>
                    <Input id="minimumPayout" defaultValue="100" type="number" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="verification" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Identity Verification
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h4 className="font-medium">Uploaded Documents</h4>
                {certificates.map((cert) => (
                  <div key={cert.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Shield className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">{cert.name}</p>
                        <p className="text-sm text-muted-foreground">{cert.file}</p>
                      </div>
                    </div>
                    <Badge variant={cert.status === "verified" ? "default" : "secondary"}>
                      {cert.status === "verified" ? (
                        <><Check className="h-3 w-3 mr-1" /> Verified</>
                      ) : (
                        "Pending"
                      )}
                    </Badge>
                  </div>
                ))}
              </div>

              <Button variant="outline" className="gap-2">
                <Upload className="h-4 w-4" />
                Upload New Document
              </Button>

              <div className="bg-muted/50 p-4 rounded-lg">
                <h4 className="font-medium mb-2">Verification Benefits</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Higher visibility in search results</li>
                  <li>• Verified badge on your profile</li>
                  <li>• Access to premium job postings</li>
                  <li>• Increased student trust and bookings</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="flex justify-end gap-4">
        <Button variant="outline">Cancel</Button>
        <Button>Save Changes</Button>
      </div>
    </div>
  );
};