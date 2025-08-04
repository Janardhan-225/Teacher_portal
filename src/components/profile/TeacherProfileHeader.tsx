import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { 
  Star, 
  MapPin, 
  Globe, 
  Shield, 
  Award, 
  Clock,
  Play,
  Users,
  Video,
  CheckCircle
} from "lucide-react";

interface TeacherProfileHeaderProps {
  teacher: {
    name: string;
    avatar: string;
    videoUrl?: string;
    subjects: string[];
    languages: string[];
    badges: string[];
    rating: number;
    reviewCount: number;
    isOnline: boolean;
    isVerified: boolean;
    location: string;
    mode: string[];
  };
}

export const TeacherProfileHeader = ({ teacher }: TeacherProfileHeaderProps) => {
  const getBadgeIcon = (badge: string) => {
    switch (badge.toLowerCase()) {
      case "verified":
        return <Shield className="w-3 h-3" />;
      case "top rated":
        return <Award className="w-3 h-3" />;
      case "quick responder":
        return <Clock className="w-3 h-3" />;
      default:
        return <CheckCircle className="w-3 h-3" />;
    }
  };

  const getBadgeColor = (badge: string) => {
    switch (badge.toLowerCase()) {
      case "verified":
        return "bg-success text-success-foreground";
      case "top rated":
        return "bg-amber-500 text-white";
      case "quick responder":
        return "bg-primary text-primary-foreground";
      default:
        return "bg-secondary text-secondary-foreground";
    }
  };

  return (
    <div className="bg-gradient-to-br from-primary-soft via-background to-secondary-soft">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Avatar & Video */}
            <div className="flex flex-col items-center lg:items-start space-y-4">
              <div className="relative">
                <Avatar className="w-32 h-32 lg:w-40 lg:h-40 border-4 border-background shadow-xl">
                  <AvatarImage src={teacher.avatar} alt={teacher.name} />
                  <AvatarFallback className="text-2xl font-bold">
                    {teacher.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                
                {/* Online Status */}
                <div className={`absolute bottom-2 right-2 w-6 h-6 rounded-full border-4 border-background ${
                  teacher.isOnline ? "bg-success" : "bg-muted"
                }`} />
                
                {/* Verified Badge */}
                {teacher.isVerified && (
                  <div className="absolute top-0 right-0 bg-success rounded-full p-2 shadow-lg">
                    <Shield className="w-4 h-4 text-success-foreground" />
                  </div>
                )}
              </div>

              {/* Video Introduction */}
              {teacher.videoUrl && (
                <div className="relative group cursor-pointer bg-muted rounded-lg overflow-hidden w-full max-w-xs">
                  <div className="aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                    <div className="text-center space-y-2">
                      <div className="w-16 h-16 bg-background/90 rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                        <Play className="w-6 h-6 text-primary ml-1" />
                      </div>
                      <p className="text-sm font-medium">Watch Introduction</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Main Info */}
            <div className="lg:col-span-2 space-y-6">
              {/* Name & Badges */}
              <div className="text-center lg:text-left">
                <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-3">
                  {teacher.name}
                </h1>
                
                {/* Status Badges */}
                <div className="flex flex-wrap gap-2 justify-center lg:justify-start mb-4">
                  {teacher.badges.map((badge) => (
                    <Badge 
                      key={badge} 
                      className={`${getBadgeColor(badge)} flex items-center gap-1 text-xs font-medium`}
                    >
                      {getBadgeIcon(badge)}
                      {badge}
                    </Badge>
                  ))}
                </div>

                {/* Online Status */}
                <div className="flex items-center gap-2 justify-center lg:justify-start text-sm">
                  <div className={`w-2 h-2 rounded-full ${teacher.isOnline ? "bg-success" : "bg-muted-foreground"}`} />
                  <span className={teacher.isOnline ? "text-success" : "text-muted-foreground"}>
                    {teacher.isOnline ? "Online now" : "Last seen 2 hours ago"}
                  </span>
                </div>
              </div>

              {/* Rating & Reviews */}
              <div className="flex items-center justify-center lg:justify-start gap-4">
                <div className="flex items-center gap-2">
                  <div className="flex items-center">
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${
                          i < Math.floor(teacher.rating) 
                            ? "text-amber-400 fill-current" 
                            : "text-muted-foreground"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="font-semibold text-lg">{teacher.rating}</span>
                  <span className="text-muted-foreground">
                    ({teacher.reviewCount} reviews)
                  </span>
                </div>
              </div>

              {/* Subjects */}
              <div className="space-y-3">
                <h3 className="font-semibold text-center lg:text-left">Subjects I Teach</h3>
                <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
                  {teacher.subjects.map((subject) => (
                    <Badge key={subject} variant="outline" className="text-sm">
                      {subject}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Languages & Location */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2 justify-center lg:justify-start">
                  <Globe className="w-4 h-4 text-primary" />
                  <span className="text-muted-foreground">Languages:</span>
                  <span>{teacher.languages.join(", ")}</span>
                </div>
                
                <div className="flex items-center gap-2 justify-center lg:justify-start">
                  <MapPin className="w-4 h-4 text-primary" />
                  <span className="text-muted-foreground">Location:</span>
                  <span>{teacher.location}</span>
                </div>
              </div>

              {/* Teaching Mode */}
              <div className="flex items-center gap-4 justify-center lg:justify-start">
                <div className="flex items-center gap-2">
                  {teacher.mode.includes("online") && (
                    <div className="flex items-center gap-1 px-3 py-1 bg-primary/10 rounded-full">
                      <Video className="w-4 h-4 text-primary" />
                      <span className="text-sm font-medium">Online</span>
                    </div>
                  )}
                  {teacher.mode.includes("offline") && (
                    <div className="flex items-center gap-1 px-3 py-1 bg-secondary/10 rounded-full">
                      <Users className="w-4 h-4 text-secondary" />
                      <span className="text-sm font-medium">In-Person</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};