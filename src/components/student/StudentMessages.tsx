import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { 
  Search,
  MessageSquare,
  Send,
  Paperclip,
  MoreVertical,
  Phone,
  Video,
  Archive,
  Star
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";

export const StudentMessages = () => {
  const [selectedChat, setSelectedChat] = useState<number | null>(1);
  const [newMessage, setNewMessage] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const { toast } = useToast();

  const conversations = [
    {
      id: 1,
      teacher: "Dr. Sarah Chen",
      subject: "Mathematics",
      lastMessage: "Great job on today's calculus session! Here are some practice problems for next time.",
      timestamp: "2 hours ago",
      unread: 2,
      avatar: "/placeholder.svg",
      online: true
    },
    {
      id: 2,
      teacher: "Prof. Michael Rodriguez",
      subject: "Physics",
      lastMessage: "Don't forget to review quantum mechanics before our next session",
      timestamp: "1 day ago",
      unread: 0,
      avatar: "/placeholder.svg",
      online: false
    },
    {
      id: 3,
      teacher: "Dr. Emily Watson",
      subject: "Chemistry",
      lastMessage: "The molecular bonding concepts you learned today are foundational...",
      timestamp: "2 days ago",
      unread: 1,
      avatar: "/placeholder.svg",
      online: true
    },
    {
      id: 4,
      teacher: "Dr. James Wilson",
      subject: "Biology",
      lastMessage: "Your understanding of cellular processes has improved significantly!",
      timestamp: "3 days ago",
      unread: 0,
      avatar: "/placeholder.svg",
      online: false
    }
  ];

  const messages = {
    1: [
      {
        id: 1,
        sender: "teacher",
        content: "Hi Alex! Ready for today's calculus session?",
        timestamp: "10:00 AM",
        date: "Today"
      },
      {
        id: 2,
        sender: "student",
        content: "Yes, I'm ready! I've been working on the integration problems you assigned.",
        timestamp: "10:02 AM",
        date: "Today"
      },
      {
        id: 3,
        sender: "teacher",
        content: "Excellent! Let's start with those and then move on to some new concepts.",
        timestamp: "10:03 AM",
        date: "Today"
      },
      {
        id: 4,
        sender: "teacher",
        content: "Great job on today's calculus session! Here are some practice problems for next time.",
        timestamp: "2:30 PM",
        date: "Today"
      },
      {
        id: 5,
        sender: "teacher",
        content: "📎 calculus_practice_problems.pdf",
        timestamp: "2:31 PM",
        date: "Today",
        isAttachment: true
      }
    ]
  };

  const selectedConversation = conversations.find(conv => conv.id === selectedChat);
  const currentMessages = messages[selectedChat as keyof typeof messages] || [];

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;

    toast({
      title: "Message sent",
      description: "Your message has been delivered",
    });
    
    setNewMessage("");
  };

  const handleStartCall = (type: "voice" | "video") => {
    toast({
      title: `Starting ${type} call`,
      description: `Initiating ${type} call with ${selectedConversation?.teacher}`,
    });
  };

  const filteredConversations = conversations.filter(conv =>
    conv.teacher.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conv.subject.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold">Messages</h2>
        <p className="text-muted-foreground">Chat with your teachers and get help</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[600px]">
        {/* Conversations List */}
        <Card className="lg:col-span-1">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Conversations</CardTitle>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search conversations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-[450px]">
              <div className="space-y-1 p-3">
                {filteredConversations.map((conversation) => (
                  <div
                    key={conversation.id}
                    className={`p-3 rounded-lg cursor-pointer transition-colors hover:bg-muted ${
                      selectedChat === conversation.id ? "bg-muted" : ""
                    }`}
                    onClick={() => setSelectedChat(conversation.id)}
                  >
                    <div className="flex items-start gap-3">
                      <div className="relative">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={conversation.avatar} alt={conversation.teacher} />
                          <AvatarFallback>{conversation.teacher.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        {conversation.online && (
                          <div className="absolute -bottom-0.5 -right-0.5 h-3 w-3 bg-green-500 border-2 border-background rounded-full"></div>
                        )}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium text-sm truncate">{conversation.teacher}</h4>
                          <span className="text-xs text-muted-foreground">{conversation.timestamp}</span>
                        </div>
                        
                        <Badge variant="secondary" className="text-xs mb-1">
                          {conversation.subject}
                        </Badge>
                        
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {conversation.lastMessage}
                        </p>
                        
                        {conversation.unread > 0 && (
                          <div className="flex justify-end mt-1">
                            <Badge variant="destructive" className="text-xs h-5 w-5 rounded-full p-0 flex items-center justify-center">
                              {conversation.unread}
                            </Badge>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Chat Window */}
        <Card className="lg:col-span-2">
          {selectedConversation ? (
            <>
              <CardHeader className="pb-3 border-b">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={selectedConversation.avatar} alt={selectedConversation.teacher} />
                        <AvatarFallback>{selectedConversation.teacher.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      {selectedConversation.online && (
                        <div className="absolute -bottom-0.5 -right-0.5 h-3 w-3 bg-green-500 border-2 border-background rounded-full"></div>
                      )}
                    </div>
                    <div>
                      <h3 className="font-semibold">{selectedConversation.teacher}</h3>
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary" className="text-xs">
                          {selectedConversation.subject}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {selectedConversation.online ? "Online" : "Offline"}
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
              </CardHeader>
              
              <CardContent className="p-0">
                <ScrollArea className="h-[400px] p-4">
                  <div className="space-y-4">
                    {currentMessages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${message.sender === "student" ? "justify-end" : "justify-start"}`}
                      >
                        <div className={`max-w-[80%] ${
                          message.sender === "student"
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted"
                        } rounded-lg p-3`}>
                          {message.isAttachment ? (
                            <div className="flex items-center gap-2">
                              <Paperclip className="h-4 w-4" />
                              <span className="text-sm underline">{message.content.replace('📎 ', '')}</span>
                            </div>
                          ) : (
                            <p className="text-sm">{message.content}</p>
                          )}
                          <div className={`text-xs mt-1 ${
                            message.sender === "student" 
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
              </CardContent>
            </>
          ) : (
            <CardContent className="flex items-center justify-center h-full">
              <div className="text-center">
                <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Select a conversation</h3>
                <p className="text-muted-foreground">Choose a teacher from the list to start chatting</p>
              </div>
            </CardContent>
          )}
        </Card>
      </div>
    </div>
  );
};