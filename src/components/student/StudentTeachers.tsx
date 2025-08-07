import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { 
  Search,
  Heart,
  Star,
  MapPin,
  Clock,
  Users,
  BookOpen,
  MessageSquare
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";

export const StudentTeachers = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [favorites, setFavorites] = useState(new Set([1, 3]));
  const { toast } = useToast();

  const favoriteTeachers = [
    {
      id: 1,
      name: "Dr. Sarah Chen",
      subjects: ["Mathematics", "Statistics"],
      rating: 4.9,
      reviewCount: 127,
      pricePerHour: 50,
      location: "New York, NY",
      mode: "Both",
      experience: "8 years",
      avatar: "/placeholder.svg",
      bio: "PhD in Mathematics with specialization in advanced calculus and statistics.",
      availability: "Available",
      verified: true,
      sessionsCompleted: 5
    },
    {
      id: 3,
      name: "Dr. Emily Watson",
      subjects: ["Chemistry", "Biochemistry"],
      rating: 4.8,
      reviewCount: 89,
      pricePerHour: 60,
      location: "Boston, MA",
      mode: "Online",
      experience: "6 years",
      avatar: "/placeholder.svg",
      bio: "Experienced chemistry professor with focus on organic and biochemistry.",
      availability: "Available",
      verified: true,
      sessionsCompleted: 3
    }
  ];

  const recommendedTeachers = [
    {
      id: 4,
      name: "Prof. Michael Rodriguez",
      subjects: ["Physics", "Engineering"],
      rating: 4.7,
      reviewCount: 156,
      pricePerHour: 75,
      location: "Los Angeles, CA",
      mode: "Both",
      experience: "10 years",
      avatar: "/placeholder.svg",
      bio: "Professor of Physics with expertise in quantum mechanics and engineering.",
      availability: "Available",
      verified: true,
      recommended: "Based on your physics interests"
    },
    {
      id: 5,
      name: "Dr. James Wilson",
      subjects: ["Biology", "Genetics"],
      rating: 4.6,
      reviewCount: 98,
      pricePerHour: 45,
      location: "Chicago, IL",
      mode: "Online",
      experience: "5 years",
      avatar: "/placeholder.svg",
      bio: "Biology researcher specializing in genetics and molecular biology.",
      availability: "Busy",
      verified: true,
      recommended: "High rating in Biology"
    },
    {
      id: 6,
      name: "Prof. Lisa Chang",
      subjects: ["Computer Science", "Programming"],
      rating: 4.9,
      reviewCount: 203,
      pricePerHour: 80,
      location: "San Francisco, CA",
      mode: "Both",
      experience: "12 years",
      avatar: "/placeholder.svg",
      bio: "Senior software engineer and CS professor with industry experience.",
      availability: "Available",
      verified: true,
      recommended: "Popular choice for programming"
    }
  ];

  const toggleFavorite = (teacherId: number) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(teacherId)) {
        newFavorites.delete(teacherId);
        toast({
          title: "Removed from favorites",
          description: "Teacher removed from your favorites list",
        });
      } else {
        newFavorites.add(teacherId);
        toast({
          title: "Added to favorites",
          description: "Teacher added to your favorites list",
        });
      }
      return newFavorites;
    });
  };

  const handleBookSession = (teacher: any) => {
    toast({
      title: "Booking Session",
      description: `Opening booking form for ${teacher.name}`,
    });
  };

  const handleMessage = (teacher: any) => {
    toast({
      title: "Opening Chat",
      description: `Starting conversation with ${teacher.name}`,
    });
  };

  const renderTeacherCard = (teacher: any, showSessionCount = false) => (
    <Card key={teacher.id} className="hover:shadow-lg transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <div className="relative">
            <Avatar className="h-16 w-16">
              <AvatarImage src={teacher.avatar} alt={teacher.name} />
              <AvatarFallback>{teacher.name.split(' ').map((n: string) => n[0]).join('')}</AvatarFallback>
            </Avatar>
            {teacher.verified && (
              <div className="absolute -top-1 -right-1 bg-primary text-primary-foreground rounded-full p-1">
                <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
            )}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold">{teacher.name}</h3>
                <div className="flex items-center gap-2 mt-1">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium">{teacher.rating}</span>
                    <span className="text-sm text-muted-foreground">({teacher.reviewCount})</span>
                  </div>
                  <span className="text-sm text-muted-foreground">•</span>
                  <span className="text-sm text-muted-foreground">{teacher.experience}</span>
                </div>
              </div>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={() => toggleFavorite(teacher.id)}
                className={favorites.has(teacher.id) ? "text-red-500" : "text-muted-foreground"}
              >
                <Heart className={`h-4 w-4 ${favorites.has(teacher.id) ? "fill-current" : ""}`} />
              </Button>
            </div>

            <div className="flex flex-wrap gap-1 mt-2">
              {teacher.subjects.map((subject: string) => (
                <Badge key={subject} variant="secondary" className="text-xs">
                  {subject}
                </Badge>
              ))}
            </div>

            <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
              {teacher.bio}
            </p>

            {teacher.recommended && (
              <p className="text-sm text-primary font-medium mt-2">
                💡 {teacher.recommended}
              </p>
            )}

            {showSessionCount && (
              <p className="text-sm text-muted-foreground mt-2">
                {teacher.sessionsCompleted} sessions completed
              </p>
            )}

            <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                {teacher.location}
              </div>
              <div className="flex items-center gap-1">
                <Users className="h-4 w-4" />
                {teacher.mode}
              </div>
              <div className={`flex items-center gap-1 ${
                teacher.availability === "Available" ? "text-green-600" : "text-orange-600"
              }`}>
                <Clock className="h-4 w-4" />
                {teacher.availability}
              </div>
            </div>

            <div className="flex items-center justify-between mt-4">
              <div className="text-lg font-bold text-primary">
                ${teacher.pricePerHour}/hour
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleMessage(teacher)}
                >
                  <MessageSquare className="h-4 w-4 mr-1" />
                  Message
                </Button>
                <Button
                  size="sm"
                  onClick={() => handleBookSession(teacher)}
                  disabled={teacher.availability === "Busy"}
                >
                  <BookOpen className="h-4 w-4 mr-1" />
                  Book Session
                </Button>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  const filteredFavorites = favoriteTeachers.filter(teacher =>
    teacher.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    teacher.subjects.some(subject => subject.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const filteredRecommended = recommendedTeachers.filter(teacher =>
    teacher.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    teacher.subjects.some(subject => subject.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">My Teachers</h2>
          <p className="text-muted-foreground">Manage your favorite teachers and discover new ones</p>
        </div>
        <Button>Browse All Teachers</Button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
        <Input
          placeholder="Search teachers..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      <Tabs defaultValue="favorites" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="favorites">
            Favorites ({filteredFavorites.length})
          </TabsTrigger>
          <TabsTrigger value="recommended">
            Recommended ({filteredRecommended.length})
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="favorites" className="space-y-4">
          {filteredFavorites.length > 0 ? (
            filteredFavorites.map(teacher => renderTeacherCard(teacher, true))
          ) : (
            <Card>
              <CardContent className="p-8 text-center">
                <Heart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No favorite teachers yet</h3>
                <p className="text-muted-foreground mb-4">Add teachers to your favorites to see them here</p>
                <Button>Browse Teachers</Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>
        
        <TabsContent value="recommended" className="space-y-4">
          {filteredRecommended.length > 0 ? (
            filteredRecommended.map(teacher => renderTeacherCard(teacher))
          ) : (
            <Card>
              <CardContent className="p-8 text-center">
                <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No recommendations found</h3>
                <p className="text-muted-foreground">Try adjusting your search criteria</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};