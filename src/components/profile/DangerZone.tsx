import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  AlertTriangle,
  Download,
  Trash2,
  UserX,
  Archive,
  AlertCircle
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface DangerZoneProps {
  userInfo: any;
}

export const DangerZone: React.FC<DangerZoneProps> = () => {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showDeactivateDialog, setShowDeactivateDialog] = useState(false);
  const [confirmText, setConfirmText] = useState("");
  const [deleteReason, setDeleteReason] = useState("");
  const [confirmChecked, setConfirmChecked] = useState(false);
  
  const { toast } = useToast();

  const handleExportData = () => {
    toast({
      title: "Data export started",
      description: "Your data export will be ready for download within 24 hours. You'll receive an email notification.",
    });
  };

  const handleDeactivateAccount = () => {
    if (confirmText !== "DEACTIVATE") {
      toast({
        title: "Confirmation failed",
        description: "Please type 'DEACTIVATE' to confirm",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Account deactivated",
      description: "Your account has been deactivated. You can reactivate it by signing in again.",
    });
    setShowDeactivateDialog(false);
    setConfirmText("");
  };

  const handleDeleteAccount = () => {
    if (confirmText !== "DELETE" || !confirmChecked) {
      toast({
        title: "Confirmation failed",
        description: "Please complete all confirmation requirements",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Account deletion initiated",
      description: "Your account deletion has been scheduled. You have 30 days to cancel this request.",
      variant: "destructive"
    });
    setShowDeleteDialog(false);
    setConfirmText("");
    setDeleteReason("");
    setConfirmChecked(false);
  };

  const dangerActions = [
    {
      id: "export",
      title: "Export Account Data",
      description: "Download all your personal data, messages, and activity history",
      icon: Download,
      action: handleExportData,
      variant: "outline" as const,
      immediate: true
    },
    {
      id: "deactivate",
      title: "Deactivate Account",
      description: "Temporarily disable your account. You can reactivate it later by signing in",
      icon: UserX,
      action: () => setShowDeactivateDialog(true),
      variant: "destructive" as const,
      immediate: false
    },
    {
      id: "delete",
      title: "Delete Account",
      description: "Permanently delete your account and all associated data. This action cannot be undone",
      icon: Trash2,
      action: () => setShowDeleteDialog(true),
      variant: "destructive" as const,
      immediate: false
    }
  ];

  return (
    <div className="space-y-6">
      {/* Warning Banner */}
      <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-red-600 dark:text-red-400 mt-0.5" />
          <div>
            <h3 className="font-medium text-red-900 dark:text-red-100">
              Danger Zone
            </h3>
            <p className="text-sm text-red-800 dark:text-red-200 mt-1">
              Actions in this section are irreversible or have significant consequences. 
              Please proceed with caution and make sure you understand the implications.
            </p>
          </div>
        </div>
      </div>

      {/* Danger Actions */}
      <div className="space-y-4">
        {dangerActions.map((item) => {
          const IconComponent = item.icon;
          return (
            <Card key={item.id} className="border-red-200 dark:border-red-800">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <IconComponent className="h-5 w-5 text-red-600 dark:text-red-400 mt-0.5" />
                    <div className="flex-1">
                      <h4 className="font-medium text-red-900 dark:text-red-100">
                        {item.title}
                      </h4>
                      <p className="text-sm text-red-700 dark:text-red-300 mt-1">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  
                  <Button
                    variant={item.variant}
                    size="sm"
                    onClick={item.immediate ? item.action : item.action}
                    className={item.variant === "destructive" ? "bg-red-600 hover:bg-red-700" : ""}
                  >
                    {item.title.split(' ')[0]}
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Deactivate Account Dialog */}
      <Dialog open={showDeactivateDialog} onOpenChange={setShowDeactivateDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-red-600">
              <UserX className="h-5 w-5" />
              Deactivate Account
            </DialogTitle>
            <DialogDescription>
              This will temporarily disable your account. You can reactivate it by signing in again.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-3">
              <div className="flex items-start gap-2">
                <AlertCircle className="h-4 w-4 text-yellow-600 dark:text-yellow-400 mt-0.5" />
                <div className="text-sm text-yellow-800 dark:text-yellow-200">
                  <p className="font-medium mb-1">What happens when you deactivate:</p>
                  <ul className="list-disc list-inside space-y-1 text-xs">
                    <li>Your profile will be hidden from searches</li>
                    <li>Active sessions and bookings will remain active</li>
                    <li>You won't receive notifications</li>
                    <li>You can reactivate by signing in again</li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div>
              <Label htmlFor="deactivate-confirm">
                Type "DEACTIVATE" to confirm
              </Label>
              <Input
                id="deactivate-confirm"
                value={confirmText}
                onChange={(e) => setConfirmText(e.target.value)}
                placeholder="DEACTIVATE"
                className="mt-1"
              />
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDeactivateDialog(false)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDeactivateAccount}
              disabled={confirmText !== "DEACTIVATE"}
            >
              Deactivate Account
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Account Dialog */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-red-600">
              <Trash2 className="h-5 w-5" />
              Delete Account Permanently
            </DialogTitle>
            <DialogDescription>
              This action cannot be undone. This will permanently delete your account and all associated data.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3">
              <div className="flex items-start gap-2">
                <AlertTriangle className="h-4 w-4 text-red-600 dark:text-red-400 mt-0.5" />
                <div className="text-sm text-red-800 dark:text-red-200">
                  <p className="font-medium mb-1">This will permanently delete:</p>
                  <ul className="list-disc list-inside space-y-1 text-xs">
                    <li>Your profile and all personal information</li>
                    <li>All messages and conversation history</li>
                    <li>Booking history and reviews</li>
                    <li>Payment methods and billing history</li>
                    <li>All preferences and settings</li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div>
              <Label htmlFor="delete-reason">
                Reason for deletion (optional)
              </Label>
              <Textarea
                id="delete-reason"
                value={deleteReason}
                onChange={(e) => setDeleteReason(e.target.value)}
                placeholder="Help us improve by telling us why you're leaving..."
                className="mt-1"
                rows={3}
              />
            </div>
            
            <div>
              <Label htmlFor="delete-confirm">
                Type "DELETE" to confirm
              </Label>
              <Input
                id="delete-confirm"
                value={confirmText}
                onChange={(e) => setConfirmText(e.target.value)}
                placeholder="DELETE"
                className="mt-1"
              />
            </div>
            
            <div className="flex items-center space-x-2">
              <Checkbox
                id="understand"
                checked={confirmChecked}
                onCheckedChange={(checked) => setConfirmChecked(checked as boolean)}
              />
              <Label htmlFor="understand" className="text-sm">
                I understand that this action cannot be undone and will permanently delete all my data
              </Label>
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDeleteAccount}
              disabled={confirmText !== "DELETE" || !confirmChecked}
            >
              Delete Account Permanently
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};