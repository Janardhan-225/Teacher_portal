import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  MessageSquare,
  Send,
  Paperclip,
  Phone,
  Video,
  MoreVertical,
  Archive,
  Star
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";

interface Message {
  id: number;
  name: string;
  avatar: string;
  lastMessage: string;
  timestamp: string;
  unread: number;
  online: boolean;
  type: "teacher" | "student" | "institute";
}

interface MessageCenterProps {
  messages: Message[];
}

export const MessageCenter: React.FC<MessageCenterProps> = ({ messages }) => {
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  const [newMessage, setNewMessage] = useState("");
  const { toast } = useToast();

  const chatMessages = selectedMessage ? [
    {
      id: 1,
      sender: "them",
      content: "Hi! I wanted to confirm our session tomorrow at 3 PM.",
      timestamp: "2:30 PM",
      date: "Today"
    },
    {
      id: 2,
      sender: "me",
      content: "Yes, that works perfectly! I'll have all the materials ready.",
      timestamp: "2:32 PM",
      date: "Today"
    },
    {
      id: 3,
      sender: "them",
      content: "Great! Looking forward to it. Should I prepare anything specific?",
      timestamp: "2:35 PM",
      date: "Today"
    },
    {
      id: 4,
      sender: "me",
      content: "Just bring your calculus textbook and any practice problems you've been working on.",
      timestamp: "2:37 PM",
      date: "Today"
    },
    {
      id: 5,
      sender: "them",
      content: selectedMessage.lastMessage,
      timestamp: "Just now",
      date: "Today"
    }
  ] : [];

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedMessage) return;

    toast({
      title: "Message sent",
      description: `Message sent to ${selectedMessage.name}`,
    });
    
    setNewMessage("");
  };

  const handleStartCall = (type: "voice" | "video") => {
    if (!selectedMessage) return;
    
    toast({
      title: `Starting ${type} call`,
      description: `Initiating ${type} call with ${selectedMessage.name}`,
    });
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "teacher":
        return "bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400";
      case "student":
        return "bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400";
      case "institute":
        return "bg-purple-100 text-purple-700 dark:bg-purple-900/20 dark:text-purple-400";
      default:
        return "bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400";
    }
  };

  if (messages.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <MessageSquare className="h-12 w-12 text-muted-foreground mb-4" />
        <h3 className="text-lg font-semibold mb-2">No messages</h3>
        <p className="text-muted-foreground">Start a conversation with teachers or students</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-0 h-[600px]">
      {/* Messages List */}
      <div className="lg:col-span-1 border-r bg-muted/10">
        <ScrollArea className="h-full">
          <div className="space-y-1 p-3">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`p-3 rounded-lg cursor-pointer transition-colors hover:bg-muted ${
                  selectedMessage?.id === message.id ? "bg-muted" : ""
                }`}
                onClick={() => setSelectedMessage(message)}
              >
                <div className="flex items-start gap-3">
                  <div className="relative">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={message.avatar} alt={message.name} />
                      <AvatarFallback>{message.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    {message.online && (
                      <div className="absolute -bottom-0.5 -right-0.5 h-3 w-3 bg-green-500 border-2 border-background rounded-full"></div>
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-medium text-sm truncate">{message.name}</h4>
                      <span className="text-xs text-muted-foreground">{message.timestamp}</span>
                    </div>
                    
                    <Badge variant="secondary" className={`text-xs mb-1 ${getTypeColor(message.type)}`}>
                      {message.type}
                    </Badge>
                    
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-1">
                      {message.lastMessage}
                    </p>
                    
                    {message.unread > 0 && (
                      <div className="flex justify-end">
                        <Badge variant="destructive" className="text-xs h-5 w-5 rounded-full p-0 flex items-center justify-center">
                          {message.unread}
                        </Badge>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Chat Window */}
      <div className="lg:col-span-2">
        {selectedMessage ? (
          <div className="flex flex-col h-full">
            {/* Chat Header */}
            <div className="flex items-center justify-between p-4 border-b">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={selectedMessage.avatar} alt={selectedMessage.name} />
                    <AvatarFallback>{selectedMessage.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  {selectedMessage.online && (
                    <div className="absolute -bottom-0.5 -right-0.5 h-3 w-3 bg-green-500 border-2 border-background rounded-full"></div>
                  )}
                </div>
                <div>
                  <h3 className="font-semibold">{selectedMessage.name}</h3>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className={`text-xs ${getTypeColor(selectedMessage.type)}`}>
                      {selectedMessage.type}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      {selectedMessage.online ? "Online" : "Offline"}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" onClick={() => handleStartCall("voice")}>
                  <Phone className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm" onClick={() => handleStartCall("video")}>
                  <Video className="h-4 w-4" />
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>
                      <Star className="h-4 w-4 mr-2" />
                      Add to Favorites
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Archive className="h-4 w-4 mr-2" />
                      Archive Chat
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
            
            {/* Messages */}
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {chatMessages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === "me" ? "justify-end" : "justify-start"}`}
                  >
                    <div className={`max-w-[80%] ${
                      message.sender === "me"
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted"
                    } rounded-lg p-3`}>
                      <p className="text-sm">{message.content}</p>
                      <div className={`text-xs mt-1 ${
                        message.sender === "me" 
                          ? "text-primary-foreground/70" 
                          : "text-muted-foreground"
                      }`}>
                        {message.timestamp}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
            
            {/* Message Input */}
            <div className="border-t p-4">
              <div className="flex items-end gap-2">
                <div className="flex-1">
                  <Textarea
                    placeholder="Type your message..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    rows={2}
                    className="resize-none"
                    onKeyPress={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSendMessage();
                      }
                    }}
                  />
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm">
                    <Paperclip className="h-4 w-4" />
                  </Button>
                  <Button size="sm" onClick={handleSendMessage} disabled={!newMessage.trim()}>
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Select a conversation</h3>
              <p className="text-muted-foreground">Choose a message from the list to start chatting</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};