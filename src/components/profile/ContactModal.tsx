import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { MessageSquare, Send, Clock, Star } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
  teacher: {
    id: string;
    name: string;
    avatar: string;
    subjects: string[];
    rating: number;
    reviewCount: number;
  };
}

export const ContactModal = ({ open, onClose, teacher }: ContactModalProps) => {
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSendMessage = async () => {
    if (!message.trim()) {
      toast({
        title: "Message Required",
        description: "Please enter a message before sending.",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);

    // Simulate message sending
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      toast({
        title: "Message Sent!",
        description: `Your message has been sent to ${teacher.name}. They typically respond within a few hours.`,
      });
      
      onClose();
      setMessage("");
    } catch (error) {
      toast({
        title: "Failed to Send",
        description: "Something went wrong. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const quickMessages = [
    "Hi! I'm interested in booking a session with you.",
    "Could you tell me more about your teaching style?",
    "What's your availability this week?",
    "Do you offer trial sessions?",
    "I need help with exam preparation. Can you assist?"
  ];

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-primary" />
            Contact {teacher.name}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Teacher Info */}
          <div className="bg-muted/50 rounded-lg p-4">
            <div className="flex items-center gap-4">
              <Avatar className="w-16 h-16">
                <AvatarImage src={teacher.avatar} alt={teacher.name} />
                <AvatarFallback className="text-lg">
                  {teacher.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h3 className="font-semibold text-lg">{teacher.name}</h3>
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-amber-400 fill-current" />
                    <span className="font-medium">{teacher.rating}</span>
                    <span className="text-muted-foreground text-sm">
                      ({teacher.reviewCount} reviews)
                    </span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1">
                  {teacher.subjects.slice(0, 3).map((subject) => (
                    <Badge key={subject} variant="secondary" className="text-xs">
                      {subject}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-2 text-sm text-success">
                  <div className="w-2 h-2 bg-success rounded-full" />
                  <span>Usually responds in 2-4 hours</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Message Options */}
          <div className="space-y-3">
            <Label className="text-base font-semibold">Quick Messages</Label>
            <div className="grid gap-2">
              {quickMessages.map((quickMsg, index) => (
                <Button
                  key={index}
                  variant="outline"
                  className="justify-start text-left h-auto p-3 text-sm"
                  onClick={() => setMessage(quickMsg)}
                >
                  {quickMsg}
                </Button>
              ))}
            </div>
          </div>

          {/* Custom Message */}
          <div className="space-y-3">
            <Label htmlFor="message" className="text-base font-semibold">
              Your Message
            </Label>
            <Textarea
              id="message"
              placeholder="Write your message here..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={6}
              className="resize-none"
            />
            <div className="text-xs text-muted-foreground text-right">
              {message.length}/500 characters
            </div>
          </div>

          {/* Guidelines */}
          <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
            <h4 className="font-medium text-sm mb-2">Message Guidelines</h4>
            <ul className="text-xs text-muted-foreground space-y-1">
              <li>• Be specific about your learning goals and needs</li>
              <li>• Mention your current level and any specific challenges</li>
              <li>• Ask about their teaching approach and availability</li>
              <li>• Keep messages professional and respectful</li>
            </ul>
          </div>

          {/* Response Time Info */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span>Teachers typically respond within a few hours during business days</span>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={onClose}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSendMessage}
              disabled={!message.trim() || isLoading}
              className="flex-1 btn-hero"
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-current border-t-transparent animate-spin rounded-full" />
                  Sending...
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Send className="w-4 h-4" />
                  Send Message
                </div>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};