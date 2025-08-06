import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  MessageSquare, 
  Search, 
  Send,
  MoreVertical,
  Phone,
  Video,
  Paperclip
} from "lucide-react";

export const TeacherMessages = () => {
  const [selectedChat, setSelectedChat] = useState(1);
  const [newMessage, setNewMessage] = useState("");

  const conversations = [
    {
      id: 1,
      name: "Sarah Johnson",
      avatar: "/placeholder.svg",
      lastMessage: "Thank you for the great session today!",
      time: "10:30 AM",
      unread: 2,
      type: "student",
      institute: "Central High School"
    },
    {
      id: 2,
      name: "Springfield Academy",
      avatar: "/placeholder.svg",
      lastMessage: "We'd like to schedule an interview",
      time: "Yesterday",
      unread: 1,
      type: "institute",
      institute: "Springfield Academy"
    },
    {
      id: 3,
      name: "Michael Chen",
      avatar: "/placeholder.svg",
      lastMessage: "Could you explain the homework problem?",
      time: "Yesterday",
      unread: 0,
      type: "student",
      institute: "Tech Institute"
    },
    {
      id: 4,
      name: "Emma Davis",
      avatar: "/placeholder.svg",
      lastMessage: "Looking forward to our next chemistry session",
      time: "2 days ago",
      unread: 0,
      type: "student",
      institute: "Elite Academy"
    }
  ];

  const messages = [
    {
      id: 1,
      sender: "student",
      message: "Hi Professor Anderson! I had a question about today's math lesson.",
      time: "10:15 AM",
      avatar: "/placeholder.svg"
    },
    {
      id: 2,
      sender: "teacher",
      message: "Of course! What would you like me to clarify?",
      time: "10:16 AM"
    },
    {
      id: 3,
      sender: "student",
      message: "I'm still confused about the quadratic formula application in problem 5.",
      time: "10:18 AM",
      avatar: "/placeholder.svg"
    },
    {
      id: 4,
      sender: "teacher",
      message: "Let me break it down step by step. First, identify the coefficients a, b, and c...",
      time: "10:20 AM"
    },
    {
      id: 5,
      sender: "student",
      message: "That makes so much more sense now! Thank you for the explanation.",
      time: "10:25 AM",
      avatar: "/placeholder.svg"
    },
    {
      id: 6,
      sender: "student",
      message: "Thank you for the great session today!",
      time: "10:30 AM",
      avatar: "/placeholder.svg"
    }
  ];

  const selectedConversation = conversations.find(conv => conv.id === selectedChat);

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      // Handle sending message
      setNewMessage("");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Messages</h1>
          <p className="text-muted-foreground">Chat with students and institutes.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[600px]">
        {/* Conversations List */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5" />
              Conversations
            </CardTitle>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search conversations..." className="pl-10" />
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-[400px]">
              {conversations.map((conversation) => (
                <div
                  key={conversation.id}
                  className={`p-4 border-b cursor-pointer hover:bg-muted/50 transition-colors ${
                    selectedChat === conversation.id ? 'bg-muted' : ''
                  }`}
                  onClick={() => setSelectedChat(conversation.id)}
                >
                  <div className="flex items-start gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={conversation.avatar} alt={conversation.name} />
                      <AvatarFallback>{conversation.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium text-foreground truncate">{conversation.name}</h4>
                        <span className="text-xs text-muted-foreground">{conversation.time}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-muted-foreground truncate">{conversation.lastMessage}</p>
                        {conversation.unread > 0 && (
                          <Badge variant="default" className="ml-2">
                            {conversation.unread}
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline" className="text-xs">
                          {conversation.type}
                        </Badge>
                        <span className="text-xs text-muted-foreground">{conversation.institute}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Chat Area */}
        <Card className="lg:col-span-2">
          {selectedConversation ? (
            <>
              {/* Chat Header */}
              <CardHeader className="border-b">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={selectedConversation.avatar} alt={selectedConversation.name} />
                      <AvatarFallback>{selectedConversation.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-medium text-foreground">{selectedConversation.name}</h3>
                      <p className="text-sm text-muted-foreground">{selectedConversation.institute}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {selectedConversation.type === "student" && (
                      <>
                        <Button size="sm" variant="outline">
                          <Phone className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <Video className="h-4 w-4" />
                        </Button>
                      </>
                    )}
                    <Button size="sm" variant="outline">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>

              {/* Messages */}
              <CardContent className="p-0">
                <ScrollArea className="h-[400px] p-4">
                  <div className="space-y-4">
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex gap-3 ${
                          message.sender === "teacher" ? "justify-end" : "justify-start"
                        }`}
                      >
                        {message.sender === "student" && (
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={message.avatar} alt="Student" />
                            <AvatarFallback>S</AvatarFallback>
                          </Avatar>
                        )}
                        <div
                          className={`max-w-[70%] p-3 rounded-lg ${
                            message.sender === "teacher"
                              ? "bg-primary text-primary-foreground"
                              : "bg-muted"
                          }`}
                        >
                          <p className="text-sm">{message.message}</p>
                          <span
                            className={`text-xs mt-1 block ${
                              message.sender === "teacher"
                                ? "text-primary-foreground/70"
                                : "text-muted-foreground"
                            }`}
                          >
                            {message.time}
                          </span>
                        </div>
                        {message.sender === "teacher" && (
                          <Avatar className="h-8 w-8">
                            <AvatarImage src="/placeholder.svg" alt="You" />
                            <AvatarFallback>PA</AvatarFallback>
                          </Avatar>
                        )}
                      </div>
                    ))}
                  </div>
                </ScrollArea>

                {/* Message Input */}
                <div className="border-t p-4">
                  <div className="flex items-center gap-2">
                    <Button size="sm" variant="outline">
                      <Paperclip className="h-4 w-4" />
                    </Button>
                    <Input
                      placeholder="Type your message..."
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                      className="flex-1"
                    />
                    <Button size="sm" onClick={handleSendMessage}>
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </>
          ) : (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <MessageSquare className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <h3 className="font-medium text-foreground mb-2">Select a conversation</h3>
                <p className="text-sm text-muted-foreground">
                  Choose a conversation from the left to start messaging
                </p>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};