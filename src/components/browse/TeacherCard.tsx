import { useState } from "react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { 
  Star, 
  MapPin, 
  Clock, 
  Heart, 
  Monitor, 
  Users, 
  Shield,
  Calendar,
  Video
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { SignedIn, SignedOut, useAuth } from "@clerk/clerk-react";

interface Teacher {
  id: string;
  name: string;
  avatar: string;
  subjects: string[];
  rating: number;
  reviewCount: number;
  pricePerHour: number;
  location: string;
  mode: string[];
  experience: string;
  bio: string;
  availability: string[];
  verified: boolean;
}

interface TeacherCardProps {
  teacher: Teacher;
}

export const TeacherCard = ({ teacher }: TeacherCardProps) => {
  const [isFavorited, setIsFavorited] = useState(false);
  const [isBooking, setIsBooking] = useState(false);
  const { toast } = useToast();
  const { isSignedIn } = useAuth();

  const handleFavorite = () => {
    if (!isSignedIn) {
      toast({
        title: "Sign in required",
        description: "Please sign in to save favorite teachers.",
        variant: "destructive"
      });
      return;
    }
    
    setIsFavorited(!isFavorited);
    toast({
      title: isFavorited ? "Removed from favorites" : "Added to favorites",
      description: isFavorited 
        ? `${teacher.name} removed from your favorites` 
        : `${teacher.name} added to your favorites`,
    });
  };

  const handleBookNow = () => {
    if (!isSignedIn) {
      toast({
        title: "Sign in required",
        description: "Please sign in to book a session.",
        variant: "destructive"
      });
      return;
    }
    
    setIsBooking(true);
    // Simulate booking process
    setTimeout(() => {
      setIsBooking(false);
      toast({
        title: "Booking initiated",
        description: `Opening booking form for ${teacher.name}`,
      });
    }, 1000);
  };

  const handleViewProfile = () => {
    toast({
      title: "Profile view",
      description: `Opening detailed profile for ${teacher.name}`,
    });
  };

  return (
    <Card className="category-card hover:shadow-xl transition-all duration-300 group relative overflow-hidden">
      {/* Favorite Button */}
      <Button
        variant="ghost"
        size="sm"
        className="absolute top-3 right-3 z-10 h-8 w-8 p-0 bg-background/80 backdrop-blur-sm hover:bg-background"
        onClick={handleFavorite}
      >
        <Heart 
          className={`w-4 h-4 transition-colors ${
            isFavorited 
              ? "text-red-500 fill-current" 
              : "text-muted-foreground hover:text-red-500"
          }`} 
        />
      </Button>

      <CardContent className="p-6">
        {/* Teacher Info */}
        <div className="flex items-start gap-4 mb-4">
          <div className="relative">
            <Avatar className="w-16 h-16 border-2 border-primary/20">
              <AvatarImage src={teacher.avatar} alt={teacher.name} />
              <AvatarFallback className="text-lg font-semibold">
                {teacher.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            {teacher.verified && (
              <div className="absolute -bottom-1 -right-1 bg-success rounded-full p-1">
                <Shield className="w-3 h-3 text-success-foreground" />
              </div>
            )}
          </div>
          
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-lg mb-1 truncate">{teacher.name}</h3>
            <div className="flex items-center gap-1 mb-2">
              <Star className="w-4 h-4 text-amber-400 fill-current" />
              <span className="font-medium">{teacher.rating}</span>
              <span className="text-muted-foreground text-sm">
                ({teacher.reviewCount} reviews)
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
              <Clock className="w-4 h-4" />
              <span>{teacher.experience}</span>
            </div>
          </div>
        </div>

        {/* Subjects */}
        <div className="mb-4">
          <div className="flex flex-wrap gap-1">
            {teacher.subjects.slice(0, 3).map((subject) => (
              <Badge key={subject} variant="secondary" className="text-xs">
                {subject}
              </Badge>
            ))}
            {teacher.subjects.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{teacher.subjects.length - 3} more
              </Badge>
            )}
          </div>
        </div>

        {/* Bio */}
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {teacher.bio}
        </p>

        {/* Teaching Mode & Location */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-sm">
            <div className="flex items-center gap-1">
              {teacher.mode.includes("online") && (
                <Monitor className="w-4 h-4 text-primary" />
              )}
              {teacher.mode.includes("offline") && (
                <Users className="w-4 h-4 text-secondary" />
              )}
            </div>
            <span className="text-muted-foreground">
              {teacher.mode.includes("online") && teacher.mode.includes("offline") 
                ? "Online & In-Person" 
                : teacher.mode.includes("online") 
                ? "Online Only" 
                : "In-Person Only"}
            </span>
          </div>
          
          {teacher.mode.includes("offline") && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4" />
              <span>{teacher.location}</span>
            </div>
          )}
        </div>

        {/* Price */}
        <div className="text-right mb-4">
          <div className="text-2xl font-bold text-primary">
            ${teacher.pricePerHour}
          </div>
          <div className="text-sm text-muted-foreground">per hour</div>
        </div>
      </CardContent>

      <CardFooter className="p-6 pt-0 space-y-2">
        {/* Quick Book Button */}
        <SignedIn>
          <Button 
            className="w-full btn-hero"
            onClick={handleBookNow}
            disabled={isBooking}
          >
            {isBooking ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-current border-t-transparent animate-spin rounded-full" />
                Booking...
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Book Now
              </div>
            )}
          </Button>
        </SignedIn>
        
        <SignedOut>
          <Button 
            className="w-full btn-hero"
            onClick={handleBookNow}
          >
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Sign in to Book
            </div>
          </Button>
        </SignedOut>

        {/* View Profile Button */}
        <Button 
          variant="outline" 
          className="w-full"
          onClick={handleViewProfile}
        >
          View Profile
        </Button>
      </CardFooter>

      {/* Hover Effect Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
    </Card>
  );
};