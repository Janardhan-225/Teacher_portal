import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TeacherCard } from "@/components/browse/TeacherCard";
import { ChevronLeft, ChevronRight, Users } from "lucide-react";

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

interface SimilarTeachersProps {
  currentTeacherId: string;
}

// Mock similar teachers data
const mockSimilarTeachers: Teacher[] = [
  {
    id: "2",
    name: "Michael Chen",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    subjects: ["Mathematics", "Statistics"],
    rating: 4.8,
    reviewCount: 89,
    pricePerHour: 50,
    location: "San Francisco, CA",
    mode: ["online"],
    experience: "6-10 years",
    bio: "Data scientist turned educator with expertise in advanced mathematics and statistics.",
    availability: ["evening"],
    verified: true
  },
  {
    id: "3",
    name: "Prof. David Kumar",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    subjects: ["Physics", "Mathematics"],
    rating: 4.9,
    reviewCount: 203,
    pricePerHour: 55,
    location: "Austin, TX",
    mode: ["online", "offline"],
    experience: "10+ years",
    bio: "University professor with 15 years of teaching experience in physics and mathematics.",
    availability: ["morning", "evening"],
    verified: true
  },
  {
    id: "4",
    name: "Dr. Rachel Adams",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
    subjects: ["Calculus", "Algebra"],
    rating: 4.7,
    reviewCount: 156,
    pricePerHour: 42,
    location: "Chicago, IL",
    mode: ["online", "offline"],
    experience: "6-10 years",
    bio: "PhD in Mathematics with specialization in calculus and algebraic structures.",
    availability: ["morning", "afternoon"],
    verified: true
  },
  {
    id: "5",
    name: "James Wilson",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
    subjects: ["Physics", "Engineering"],
    rating: 4.6,
    reviewCount: 94,
    pricePerHour: 48,
    location: "Seattle, WA",
    mode: ["online"],
    experience: "6-10 years",
    bio: "Mechanical engineer with passion for teaching physics and engineering concepts.",
    availability: ["afternoon", "evening"],
    verified: false
  }
];

export const SimilarTeachers = ({ currentTeacherId }: SimilarTeachersProps) => {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call to fetch similar teachers
    setTimeout(() => {
      // Filter out current teacher
      const similarTeachers = mockSimilarTeachers.filter(
        teacher => teacher.id !== currentTeacherId
      );
      setTeachers(similarTeachers);
      setLoading(false);
    }, 500);
  }, [currentTeacherId]);

  const itemsPerPage = 3;
  const maxIndex = Math.max(0, teachers.length - itemsPerPage);

  const handlePrevious = () => {
    setCurrentIndex(prev => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex(prev => Math.min(maxIndex, prev + 1));
  };

  if (loading) {
    return (
      <Card className="category-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5 text-primary" />
            Similar Teachers
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 3 }, (_, i) => (
              <div key={i} className="animate-pulse">
                <div className="h-80 bg-muted rounded-lg"></div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (teachers.length === 0) {
    return null;
  }

  const visibleTeachers = teachers.slice(currentIndex, currentIndex + itemsPerPage);

  return (
    <Card className="category-card">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5 text-primary" />
            Similar Teachers
          </CardTitle>
          
          {/* Navigation Controls */}
          {teachers.length > itemsPerPage && (
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handlePrevious}
                disabled={currentIndex === 0}
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <span className="text-sm text-muted-foreground">
                {currentIndex + 1} - {Math.min(currentIndex + itemsPerPage, teachers.length)} of {teachers.length}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={handleNext}
                disabled={currentIndex >= maxIndex}
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {/* Teachers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleTeachers.map((teacher, index) => (
            <div
              key={teacher.id}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <TeacherCard teacher={teacher} />
            </div>
          ))}
        </div>

        {/* Show All Button */}
        {teachers.length > itemsPerPage && (
          <div className="text-center mt-6">
            <Button variant="outline" asChild>
              <a href="/browse-teachers">
                View All Similar Teachers
              </a>
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};