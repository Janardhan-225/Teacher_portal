import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { TeacherProfileHeader } from "@/components/profile/TeacherProfileHeader";
import { TeacherAbout } from "@/components/profile/TeacherAbout";
import { TeacherStats } from "@/components/profile/TeacherStats";
import { TeacherAvailability } from "@/components/profile/TeacherAvailability";
import { TeacherPricing } from "@/components/profile/TeacherPricing";
import { TeacherReviews } from "@/components/profile/TeacherReviews";
import { TeacherExperience } from "@/components/profile/TeacherExperience";
import { SimilarTeachers } from "@/components/profile/SimilarTeachers";
import { BookingModal } from "@/components/profile/BookingModal";
import { ContactModal } from "@/components/profile/ContactModal";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Heart, MessageCircle, Calendar, Share2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { SignedIn, SignedOut, useAuth } from "@clerk/clerk-react";

interface TeacherProfile {
  id: string;
  name: string;
  avatar: string;
  videoUrl?: string;
  subjects: string[];
  languages: string[];
  bio: string;
  badges: string[];
  rating: number;
  reviewCount: number;
  reviews: Review[];
  availability: AvailabilitySlot[];
  pricePerHour: number;
  packageOptions: Package[];
  experience: ExperienceItem[];
  certificates: Certificate[];
  stats: {
    yearsExperience: number;
    studentsNaught: number;
    completedSessions: number;
  };
  isOnline: boolean;
  isVerified: boolean;
  location: string;
  mode: string[];
}

interface Review {
  id: string;
  studentName: string;
  studentAvatar: string;
  rating: number;
  comment: string;
  date: string;
  helpful: number;
}

interface AvailabilitySlot {
  date: string;
  time: string;
  mode: "online" | "offline";
  available: boolean;
}

interface Package {
  id: string;
  name: string;
  sessions: number;
  price: number;
  description: string;
  popular?: boolean;
}

interface ExperienceItem {
  title: string;
  organization: string;
  period: string;
  description: string;
}

interface Certificate {
  name: string;
  issuer: string;
  year: string;
  verified: boolean;
}

// Mock teacher data
const mockTeacher: TeacherProfile = {
  id: "1",
  name: "Dr. Sarah Johnson",
  avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face",
  videoUrl: "https://example.com/intro-video.mp4",
  subjects: ["Mathematics", "Physics", "Calculus", "Algebra"],
  languages: ["English", "Spanish", "French"],
  bio: "Passionate educator with over 12 years of experience in mathematics and physics education. I believe in making complex concepts accessible through real-world applications and interactive learning methods. My students consistently achieve their academic goals and develop a genuine love for STEM subjects.",
  badges: ["Verified", "Top Rated", "Quick Responder"],
  rating: 4.9,
  reviewCount: 127,
  reviews: [],
  availability: [],
  pricePerHour: 45,
  packageOptions: [
    {
      id: "1",
      name: "Trial Session",
      sessions: 1,
      price: 35,
      description: "Get to know my teaching style"
    },
    {
      id: "2",
      name: "Weekly Package",
      sessions: 4,
      price: 160,
      description: "4 sessions over 4 weeks",
      popular: true
    },
    {
      id: "3",
      name: "Monthly Intensive",
      sessions: 8,
      price: 300,
      description: "8 sessions with homework support"
    }
  ],
  experience: [
    {
      title: "Senior Mathematics Teacher",
      organization: "Boston International School",
      period: "2018 - Present",
      description: "Teaching advanced mathematics and physics to high school students"
    },
    {
      title: "Private Tutor",
      organization: "Independent",
      period: "2012 - 2018",
      description: "Specialized in SAT/ACT prep and college-level mathematics"
    }
  ],
  certificates: [
    {
      name: "PhD in Mathematics",
      issuer: "MIT",
      year: "2012",
      verified: true
    },
    {
      name: "Teaching Excellence Certificate",
      issuer: "Harvard Education",
      year: "2020",
      verified: true
    }
  ],
  stats: {
    yearsExperience: 12,
    studentsNaught: 250,
    completedSessions: 1200
  },
  isOnline: true,
  isVerified: true,
  location: "Boston, MA",
  mode: ["online", "offline"]
};

const TeacherProfile = () => {
  const { id } = useParams();
  const [teacher, setTeacher] = useState<TeacherProfile | null>(null);
  const [isFavorited, setIsFavorited] = useState(false);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();
  const { isSignedIn } = useAuth();

  useEffect(() => {
    // Simulate API call to fetch teacher data
    setTimeout(() => {
      setTeacher(mockTeacher);
      setLoading(false);
    }, 800);
  }, [id]);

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
        ? `${teacher?.name} removed from your favorites` 
        : `${teacher?.name} added to your favorites`,
    });
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${teacher?.name} - TeachHub`,
        text: `Check out ${teacher?.name}'s profile on TeachHub`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: "Link copied",
        description: "Profile link copied to clipboard",
      });
    }
  };

  const handleBookSession = () => {
    if (!isSignedIn) {
      toast({
        title: "Sign in required",
        description: "Please sign in to book a session.",
        variant: "destructive"
      });
      return;
    }
    setShowBookingModal(true);
  };

  const handleContact = () => {
    if (!isSignedIn) {
      toast({
        title: "Sign in required",
        description: "Please sign in to contact teachers.",
        variant: "destructive"
      });
      return;
    }
    setShowContactModal(true);
  };

  if (loading || !teacher) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-20">
          <div className="animate-pulse space-y-8">
            <div className="h-64 bg-muted rounded-lg"></div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <div className="h-32 bg-muted rounded-lg"></div>
                <div className="h-48 bg-muted rounded-lg"></div>
              </div>
              <div className="space-y-6">
                <div className="h-40 bg-muted rounded-lg"></div>
                <div className="h-32 bg-muted rounded-lg"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Back Button */}
      <div className="container mx-auto px-4 pt-20 pb-4">
        <Button
          variant="ghost"
          onClick={() => window.history.back()}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Teachers
        </Button>
      </div>

      {/* Profile Header */}
      <TeacherProfileHeader teacher={teacher} />

      {/* Action Buttons - Mobile Sticky */}
      <div className="lg:hidden sticky top-16 z-40 bg-background/95 backdrop-blur-sm border-b border-border p-4">
        <div className="flex gap-3">
          <Button onClick={handleBookSession} className="flex-1 btn-hero">
            <Calendar className="w-4 h-4 mr-2" />
            Book Session
          </Button>
          <Button variant="outline" onClick={handleContact}>
            <MessageCircle className="w-4 h-4" />
          </Button>
          <Button variant="outline" onClick={handleFavorite}>
            <Heart className={`w-4 h-4 ${isFavorited ? "text-red-500 fill-current" : ""}`} />
          </Button>
          <Button variant="outline" onClick={handleShare}>
            <Share2 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <TeacherAbout teacher={teacher} />
            <TeacherExperience experience={teacher.experience} certificates={teacher.certificates} />
            <TeacherReviews reviews={teacher.reviews} rating={teacher.rating} reviewCount={teacher.reviewCount} />
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-6">
            {/* Desktop Action Buttons */}
            <div className="hidden lg:block sticky top-24">
              <div className="space-y-3">
                <Button onClick={handleBookSession} className="w-full btn-hero h-12">
                  <Calendar className="w-5 h-5 mr-2" />
                  Book Session
                </Button>
                <Button variant="outline" onClick={handleContact} className="w-full h-12">
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Contact Teacher
                </Button>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={handleFavorite} className="flex-1">
                    <Heart className={`w-4 h-4 ${isFavorited ? "text-red-500 fill-current" : ""}`} />
                  </Button>
                  <Button variant="outline" onClick={handleShare} className="flex-1">
                    <Share2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            <TeacherStats stats={teacher.stats} />
            <TeacherPricing 
              pricePerHour={teacher.pricePerHour} 
              packages={teacher.packageOptions}
              onBookSession={handleBookSession}
            />
            <TeacherAvailability 
              availability={teacher.availability}
              onSlotSelect={handleBookSession}
            />
          </div>
        </div>

        {/* Similar Teachers */}
        <div className="mt-16">
          <SimilarTeachers currentTeacherId={teacher.id} />
        </div>
      </div>

      <Footer />

      {/* Modals */}
      <BookingModal 
        open={showBookingModal}
        onClose={() => setShowBookingModal(false)}
        teacher={teacher}
      />
      
      <ContactModal 
        open={showContactModal}
        onClose={() => setShowContactModal(false)}
        teacher={teacher}
      />
    </div>
  );
};

export default TeacherProfile;