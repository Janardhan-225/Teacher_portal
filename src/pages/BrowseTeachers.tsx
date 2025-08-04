import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { TeacherFilters } from "@/components/browse/TeacherFilters";
import { TeacherGrid } from "@/components/browse/TeacherGrid";
import { TeacherSearch } from "@/components/browse/TeacherSearch";
import { Button } from "@/components/ui/button";
import { LayoutGrid, Map, SlidersHorizontal } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export interface FilterState {
  subjects: string[];
  location: string;
  mode: string[];
  priceRange: [number, number];
  experience: string[];
  rating: number;
  sortBy: string;
}

const BrowseTeachers = () => {
  const [filters, setFilters] = useState<FilterState>({
    subjects: [],
    location: "",
    mode: [],
    priceRange: [0, 100],
    experience: [],
    rating: 0,
    sortBy: "relevance"
  });
  
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "map">("grid");
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const updateFilters = (newFilters: Partial<FilterState>) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Header Section */}
      <div className="bg-gradient-to-br from-primary-soft via-background to-secondary-soft pt-20 pb-8">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Find Your Perfect <span className="text-primary">Teacher</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-6">
              Discover qualified educators for online and offline sessions across all subjects
            </p>
            
            {/* Search Bar */}
            <TeacherSearch 
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              filters={filters}
              onFiltersChange={updateFilters}
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Desktop Filter Sidebar */}
          <div className="hidden lg:block w-80 flex-shrink-0">
            <div className="sticky top-24">
              <TeacherFilters 
                filters={filters}
                onFiltersChange={updateFilters}
              />
            </div>
          </div>

          {/* Main Content Area */}
          <div className="flex-1">
            {/* Mobile Controls */}
            <div className="flex items-center justify-between mb-6 lg:hidden">
              <Sheet open={isFilterOpen} onOpenChange={setIsFilterOpen}>
                <SheetTrigger asChild>
                  <Button variant="outline" className="flex items-center gap-2">
                    <SlidersHorizontal className="w-4 h-4" />
                    Filters
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-80 p-0">
                  <div className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Filters</h3>
                    <TeacherFilters 
                      filters={filters}
                      onFiltersChange={updateFilters}
                    />
                  </div>
                </SheetContent>
              </Sheet>
              
              <div className="flex items-center gap-2">
                <Button
                  variant={viewMode === "grid" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                >
                  <LayoutGrid className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === "map" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("map")}
                >
                  <Map className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Desktop View Toggle */}
            <div className="hidden lg:flex items-center justify-between mb-6">
              <div className="text-muted-foreground">
                Showing 1-20 of 150+ teachers
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant={viewMode === "grid" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                >
                  <LayoutGrid className="w-4 h-4" />
                  Grid
                </Button>
                <Button
                  variant={viewMode === "map" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("map")}
                >
                  <Map className="w-4 h-4" />
                  Map
                </Button>
              </div>
            </div>

            {/* Teacher Grid */}
            <TeacherGrid 
              filters={filters}
              searchQuery={searchQuery}
              viewMode={viewMode}
            />
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default BrowseTeachers;