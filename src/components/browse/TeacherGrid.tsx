import { useState, useEffect } from "react";
import { TeacherCard } from "./TeacherCard";
import { TeacherSkeleton } from "./TeacherSkeleton";
import { Button } from "@/components/ui/button";
import { FilterState } from "@/pages/BrowseTeachers";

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

interface TeacherGridProps {
  filters: FilterState;
  searchQuery: string;
  viewMode: "grid" | "map";
}

// Mock data for teachers
const mockTeachers: Teacher[] = [
  {
    id: "1",
    name: "Dr. Sarah Johnson",
    avatar: `https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face`,
    subjects: ["Mathematics", "Physics"],
    rating: 4.9,
    reviewCount: 127,
    pricePerHour: 45,
    location: "New York, NY",
    mode: ["online", "offline"],
    experience: "10+ years",
    bio: "PhD in Mathematics with specialization in advanced calculus and physics. Passionate about making complex concepts simple.",
    availability: ["morning", "afternoon"],
    verified: true
  },
  {
    id: "2",
    name: "Michael Chen",
    avatar: `https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face`,
    subjects: ["Programming", "Computer Science"],
    rating: 4.8,
    reviewCount: 89,
    pricePerHour: 60,
    location: "San Francisco, CA",
    mode: ["online"],
    experience: "6-10 years",
    bio: "Senior Software Engineer at top tech company. Expert in Python, JavaScript, and system design.",
    availability: ["evening"],
    verified: true
  },
  {
    id: "3",
    name: "Emma Williams",
    avatar: `https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face`,
    subjects: ["English", "Literature"],
    rating: 4.7,
    reviewCount: 156,
    pricePerHour: 35,
    location: "Boston, MA",
    mode: ["online", "offline"],
    experience: "6-10 years",
    bio: "Masters in English Literature. Specialized in creative writing and academic essay preparation.",
    availability: ["morning", "afternoon"],
    verified: true
  },
  {
    id: "4",
    name: "Prof. David Kumar",
    avatar: `https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face`,
    subjects: ["Chemistry", "Biology"],
    rating: 4.9,
    reviewCount: 203,
    pricePerHour: 50,
    location: "Austin, TX",
    mode: ["online", "offline"],
    experience: "10+ years",
    bio: "University professor with 15 years of teaching experience. Research background in organic chemistry.",
    availability: ["morning", "evening"],
    verified: true
  },
  {
    id: "5",
    name: "Lisa Rodriguez",
    avatar: `https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face`,
    subjects: ["Spanish", "Languages"],
    rating: 4.8,
    reviewCount: 94,
    pricePerHour: 30,
    location: "Miami, FL",
    mode: ["online"],
    experience: "2-5 years",
    bio: "Native Spanish speaker with TESOL certification. Fluent in 4 languages and passionate about cultural exchange.",
    availability: ["afternoon", "evening"],
    verified: true
  },
  {
    id: "6",
    name: "James Thompson",
    avatar: `https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face`,
    subjects: ["Music", "Piano"],
    rating: 4.6,
    reviewCount: 71,
    pricePerHour: 40,
    location: "Nashville, TN",
    mode: ["offline", "online"],
    experience: "6-10 years",
    bio: "Professional musician and composer. Berklee graduate with performance experience in jazz and classical.",
    availability: ["afternoon", "evening"],
    verified: false
  }
];

export const TeacherGrid = ({ filters, searchQuery, viewMode }: TeacherGridProps) => {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const teachersPerPage = 12;

  useEffect(() => {
    // Simulate API loading
    setLoading(true);
    
    setTimeout(() => {
      let filteredTeachers = [...mockTeachers];

      // Apply search filter
      if (searchQuery) {
        filteredTeachers = filteredTeachers.filter(teacher =>
          teacher.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          teacher.subjects.some(subject => 
            subject.toLowerCase().includes(searchQuery.toLowerCase())
          ) ||
          teacher.bio.toLowerCase().includes(searchQuery.toLowerCase())
        );
      }

      // Apply subject filter
      if (filters.subjects.length > 0) {
        filteredTeachers = filteredTeachers.filter(teacher =>
          teacher.subjects.some(subject => filters.subjects.includes(subject))
        );
      }

      // Apply mode filter
      if (filters.mode.length > 0) {
        filteredTeachers = filteredTeachers.filter(teacher =>
          filters.mode.some(mode => teacher.mode.includes(mode))
        );
      }

      // Apply price filter
      filteredTeachers = filteredTeachers.filter(teacher =>
        teacher.pricePerHour >= filters.priceRange[0] &&
        (filters.priceRange[1] >= 100 || teacher.pricePerHour <= filters.priceRange[1])
      );

      // Apply rating filter
      if (filters.rating > 0) {
        filteredTeachers = filteredTeachers.filter(teacher =>
          teacher.rating >= filters.rating
        );
      }

      // Apply experience filter
      if (filters.experience.length > 0) {
        filteredTeachers = filteredTeachers.filter(teacher =>
          filters.experience.includes(teacher.experience)
        );
      }

      // Apply sorting
      switch (filters.sortBy) {
        case "rating":
          filteredTeachers.sort((a, b) => b.rating - a.rating);
          break;
        case "price-low":
          filteredTeachers.sort((a, b) => a.pricePerHour - b.pricePerHour);
          break;
        case "price-high":
          filteredTeachers.sort((a, b) => b.pricePerHour - a.pricePerHour);
          break;
        case "experience":
          filteredTeachers.sort((a, b) => {
            const expOrder = { "0-1 years": 1, "2-5 years": 2, "6-10 years": 3, "10+ years": 4 };
            return (expOrder[b.experience as keyof typeof expOrder] || 0) - 
                   (expOrder[a.experience as keyof typeof expOrder] || 0);
          });
          break;
        default:
          // Keep original order for relevance
          break;
      }

      setTeachers(filteredTeachers);
      setLoading(false);
    }, 800);
  }, [filters, searchQuery]);

  if (viewMode === "map") {
    return (
      <div className="bg-muted rounded-lg p-8 text-center min-h-[400px] flex items-center justify-center">
        <div>
          <h3 className="text-lg font-semibold mb-2">Map View Coming Soon</h3>
          <p className="text-muted-foreground">Interactive map to find teachers near you</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {Array.from({ length: 6 }, (_, i) => (
          <TeacherSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (teachers.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="max-w-md mx-auto">
          <h3 className="text-xl font-semibold mb-2">No teachers found</h3>
          <p className="text-muted-foreground mb-4">
            Try adjusting your filters or search terms to find more teachers.
          </p>
          <Button variant="outline" onClick={() => setPage(1)}>
            Clear Filters
          </Button>
        </div>
      </div>
    );
  }

  const startIndex = (page - 1) * teachersPerPage;
  const endIndex = startIndex + teachersPerPage;
  const paginatedTeachers = teachers.slice(startIndex, endIndex);
  const totalPages = Math.ceil(teachers.length / teachersPerPage);

  return (
    <div>
      {/* Results count */}
      <div className="mb-6 text-sm text-muted-foreground">
        Showing {startIndex + 1}-{Math.min(endIndex, teachers.length)} of {teachers.length} teachers
      </div>

      {/* Teacher Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
        {paginatedTeachers.map((teacher, index) => (
          <div
            key={teacher.id}
            className="animate-fade-in"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <TeacherCard teacher={teacher} />
          </div>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center gap-2">
          <Button
            variant="outline"
            onClick={() => setPage(page - 1)}
            disabled={page === 1}
          >
            Previous
          </Button>
          
          {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
            const pageNum = Math.max(1, Math.min(totalPages - 4, page - 2)) + i;
            if (pageNum > totalPages) return null;
            
            return (
              <Button
                key={pageNum}
                variant={pageNum === page ? "default" : "outline"}
                onClick={() => setPage(pageNum)}
                className="w-10"
              >
                {pageNum}
              </Button>
            );
          })}
          
          <Button
            variant="outline"
            onClick={() => setPage(page + 1)}
            disabled={page === totalPages}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  );
};
