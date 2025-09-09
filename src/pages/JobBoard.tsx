import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import JobSearch from "@/components/jobs/JobSearch";
import JobFilters from "@/components/jobs/JobFilters";
import JobGrid from "@/components/jobs/JobGrid";
import { useState } from "react";

export interface JobFiltersType {
  subjects: string[];
  location: string;
  mode: string[];
  salaryRange: [number, number];
  jobType: string[];
  experience: string;
  search: string;
  sortBy: string;
}

const JobBoard = () => {
  const [filters, setFilters] = useState<JobFiltersType>({
    subjects: [],
    location: "",
    mode: [],
    salaryRange: [0, 200000],
    jobType: [],
    experience: "all",
    search: "",
    sortBy: "newest"
  });

  const [showFilters, setShowFilters] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8 mt-16">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Teaching Job Board
          </h1>
          <p className="text-lg text-muted-foreground">
            Discover teaching opportunities from institutes and colleges
          </p>
        </div>

        {/* Search Bar */}
        <JobSearch 
          filters={filters}
          setFilters={setFilters}
          showFilters={showFilters}
          setShowFilters={setShowFilters}
        />

        <div className="flex gap-8 mt-8">
          {/* Desktop Filters Sidebar */}
          <div className="hidden lg:block w-80 flex-shrink-0">
            <JobFilters filters={filters} setFilters={setFilters} />
          </div>

          {/* Mobile Filters Overlay */}
          {showFilters && (
            <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm lg:hidden">
              <div className="fixed left-0 top-0 h-full w-80 bg-background border-r border-border overflow-y-auto">
                <div className="p-4">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-lg font-semibold">Filters</h2>
                    <button 
                      onClick={() => setShowFilters(false)}
                      className="text-muted-foreground hover:text-foreground"
                    >
                      ✕
                    </button>
                  </div>
                  <JobFilters filters={filters} setFilters={setFilters} />
                </div>
              </div>
            </div>
          )}

          {/* Jobs Grid */}
          <div className="flex-1">
            <JobGrid filters={filters} />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default JobBoard;