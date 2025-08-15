import { useState, useMemo } from "react";
import JobCard from "./JobCard";
import JobSkeleton from "./JobSkeleton";
import { Button } from "@/components/ui/button";
import { JobFiltersType } from "@/pages/JobBoard";

// Mock job data
const mockJobs = [
  {
    id: "1",
    title: "Mathematics Teacher",
    institute: "Delhi Public School",
    instituteLogo: "/placeholder.svg",
    description: "Teaching Mathematics to high school students with innovative methods",
    subjects: ["Mathematics", "Statistics"],
    salary: "₹4,50,000 - ₹6,00,000",
    mode: "hybrid",
    jobType: "full-time",
    location: "New Delhi",
    experience: "mid",
    status: "open",
    datePosted: "2024-01-15",
    requirements: ["B.Ed in Mathematics", "3+ years experience", "Strong communication skills"],
    isBookmarked: false
  },
  {
    id: "2",
    title: "Science Department Head",
    institute: "Ryan International School",
    instituteLogo: "/placeholder.svg",
    description: "Lead the science department and teach Physics to senior classes",
    subjects: ["Physics", "Science"],
    salary: "₹8,00,000 - ₹12,00,000",
    mode: "offline",
    jobType: "full-time",
    location: "Mumbai",
    experience: "senior",
    status: "open",
    datePosted: "2024-01-12",
    requirements: ["M.Sc Physics", "5+ years experience", "Leadership skills"],
    isBookmarked: true
  },
  {
    id: "3",
    title: "Online English Tutor",
    institute: "EduTech Solutions",
    instituteLogo: "/placeholder.svg",
    description: "Provide personalized English tutoring sessions to students worldwide",
    subjects: ["English", "Literature"],
    salary: "₹30,000 - ₹50,000",
    mode: "online",
    jobType: "part-time",
    location: "Remote",
    experience: "entry",
    status: "open",
    datePosted: "2024-01-10",
    requirements: ["Bachelor's in English", "Excellent communication", "Tech-savvy"],
    isBookmarked: false
  },
  {
    id: "4",
    title: "Computer Science Faculty",
    institute: "IIT Coaching Institute",
    instituteLogo: "/placeholder.svg",
    description: "Teach programming and computer science concepts to JEE aspirants",
    subjects: ["Computer Science", "Programming"],
    salary: "₹6,00,000 - ₹9,00,000",
    mode: "offline",
    jobType: "full-time",
    location: "Bangalore",
    experience: "mid",
    status: "interviewing",
    datePosted: "2024-01-08",
    requirements: ["B.Tech/M.Tech CS", "Industry experience preferred"],
    isBookmarked: false
  },
  {
    id: "5",
    title: "Art & Craft Teacher",
    institute: "Creative Kids Academy",
    instituteLogo: "/placeholder.svg",
    description: "Inspire creativity in young minds through art and craft activities",
    subjects: ["Art", "Craft"],
    salary: "₹2,50,000 - ₹4,00,000",
    mode: "offline",
    jobType: "contract",
    location: "Pune",
    experience: "entry",
    status: "open",
    datePosted: "2024-01-05",
    requirements: ["Fine Arts degree", "Portfolio required", "Experience with children"],
    isBookmarked: false
  },
  {
    id: "6",
    title: "Mathematics Curriculum Designer",
    institute: "EdTech Innovations",
    instituteLogo: "/placeholder.svg",
    description: "Design and develop mathematics curriculum for online learning platform",
    subjects: ["Mathematics", "Curriculum Design"],
    salary: "₹7,00,000 - ₹10,00,000",
    mode: "online",
    jobType: "full-time",
    location: "Remote",
    experience: "senior",
    status: "open",
    datePosted: "2024-01-03",
    requirements: ["M.Ed Mathematics", "Curriculum design experience", "Digital content creation"],
    isBookmarked: true
  }
];

interface JobGridProps {
  filters: JobFiltersType;
}

const JobGrid = ({ filters }: JobGridProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const jobsPerPage = 6;

  // Filter and sort jobs
  const filteredJobs = useMemo(() => {
    let filtered = mockJobs.filter(job => {
      // Search filter
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        const matchesSearch = 
          job.title.toLowerCase().includes(searchLower) ||
          job.institute.toLowerCase().includes(searchLower) ||
          job.description.toLowerCase().includes(searchLower) ||
          job.subjects.some(subject => subject.toLowerCase().includes(searchLower));
        if (!matchesSearch) return false;
      }

      // Location filter
      if (filters.location && !job.location.toLowerCase().includes(filters.location.toLowerCase())) {
        return false;
      }

      // Subjects filter
      if (filters.subjects.length > 0 && !filters.subjects.some(subject => job.subjects.includes(subject))) {
        return false;
      }

      // Mode filter
      if (filters.mode.length > 0 && !filters.mode.includes(job.mode)) {
        return false;
      }

      // Job type filter
      if (filters.jobType.length > 0 && !filters.jobType.includes(job.jobType)) {
        return false;
      }

      // Experience filter
      if (filters.experience && job.experience !== filters.experience) {
        return false;
      }

      // Salary filter (simplified for demo)
      const jobSalaryParts = job.salary.replace(/[₹,\s]/g, '').split('-');
      const minJobSalary = parseInt(jobSalaryParts[0]) * 1000;
      const maxJobSalary = jobSalaryParts.length > 1 ? parseInt(jobSalaryParts[1]) * 1000 : minJobSalary;

      const filterMinSalary = filters.salaryRange[0];
      const filterMaxSalary = filters.salaryRange[1];

      // Check for overlap: [filterMin, filterMax] overlaps with [jobMin, jobMax]
      if (maxJobSalary < filterMinSalary || minJobSalary > filterMaxSalary) {
        return false;
      }

      return true;
    });

    // Sort jobs
    switch (filters.sortBy) {
      case "salary-high":
        filtered.sort((a, b) => {
          const salaryA = parseInt(a.salary.replace(/[₹,\s-]/g, '').split('-')[0]);
          const salaryB = parseInt(b.salary.replace(/[₹,\s-]/g, '').split('-')[0]);
          return salaryB - salaryA;
        });
        break;
      case "salary-low":
        filtered.sort((a, b) => {
          const salaryA = parseInt(a.salary.replace(/[₹,\s-]/g, '').split('-')[0]);
          const salaryB = parseInt(b.salary.replace(/[₹,\s-]/g, '').split('-')[0]);
          return salaryA - salaryB;
        });
        break;
      case "newest":
      default:
        filtered.sort((a, b) => new Date(b.datePosted).getTime() - new Date(a.datePosted).getTime());
        break;
    }

    return filtered;
  }, [filters]);

  // Pagination
  const totalPages = Math.ceil(filteredJobs.length / jobsPerPage);
  const startIndex = (currentPage - 1) * jobsPerPage;
  const paginatedJobs = filteredJobs.slice(startIndex, startIndex + jobsPerPage);

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <JobSkeleton key={i} />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Results Count */}
      <div className="flex justify-between items-center">
        <p className="text-sm text-muted-foreground">
          {filteredJobs.length} job{filteredJobs.length !== 1 ? 's' : ''} found
        </p>
      </div>

      {/* Jobs Grid */}
      {paginatedJobs.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {paginatedJobs.map((job, index) => (
            <div
              key={job.id}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <JobCard job={job} />
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-lg text-muted-foreground mb-4">No jobs found matching your criteria</p>
          <p className="text-sm text-muted-foreground">Try adjusting your filters or search terms</p>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-4 mt-8">
          <Button
            variant="outline"
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
          >
            Previous
          </Button>
          
          <div className="flex items-center gap-2">
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              let pageNum;
              if (totalPages <= 5) {
                pageNum = i + 1;
              } else if (currentPage <= 3) {
                pageNum = i + 1;
              } else if (currentPage >= totalPages - 2) {
                pageNum = totalPages - 4 + i;
              } else {
                pageNum = currentPage - 2 + i;
              }

              return (
                <Button
                  key={pageNum}
                  variant={currentPage === pageNum ? "default" : "outline"}
                  size="sm"
                  onClick={() => setCurrentPage(pageNum)}
                >
                  {pageNum}
                </Button>
              );
            })}
          </div>

          <Button
            variant="outline"
            onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  );
};

export default JobGrid;