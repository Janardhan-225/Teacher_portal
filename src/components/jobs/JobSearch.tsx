import { Search, MapPin, Monitor, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { JobFiltersType } from "@/pages/JobBoard";

interface JobSearchProps {
  filters: JobFiltersType;
  setFilters: (filters: JobFiltersType) => void;
  showFilters: boolean;
  setShowFilters: (show: boolean) => void;
}

const JobSearch = ({ filters, setFilters, showFilters, setShowFilters }: JobSearchProps) => {
  const activeFilterCount = [
    ...filters.subjects,
    ...filters.mode,
    ...filters.jobType,
    filters.location,
    filters.experience
  ].filter(Boolean).length + (filters.salaryRange[0] > 0 || filters.salaryRange[1] < 200000 ? 1 : 0);

  return (
    <div className="space-y-4">
      {/* Main Search Bar */}
      <div className="flex gap-4 flex-wrap">
        <div className="flex-1 min-w-64 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Search jobs, institutes, or keywords..."
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            className="pl-10"
          />
        </div>
        
        <div className="relative min-w-48">
          <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Location"
            value={filters.location}
            onChange={(e) => setFilters({ ...filters, location: e.target.value })}
            className="pl-10"
          />
        </div>

        <Button 
          variant="outline" 
          onClick={() => setShowFilters(!showFilters)}
          className="lg:hidden"
        >
          <Filter className="h-4 w-4 mr-2" />
          Filters
          {activeFilterCount > 0 && (
            <Badge variant="secondary" className="ml-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
              {activeFilterCount}
            </Badge>
          )}
        </Button>
      </div>

      {/* Quick Filters */}
      <div className="flex gap-2 flex-wrap">
        {["online", "offline"].map((mode) => (
          <Button
            key={mode}
            variant={filters.mode.includes(mode) ? "default" : "outline"}
            size="sm"
            onClick={() => {
              const newMode = filters.mode.includes(mode)
                ? filters.mode.filter(m => m !== mode)
                : [...filters.mode, mode];
              setFilters({ ...filters, mode: newMode });
            }}
            className="capitalize"
          >
            <Monitor className="h-3 w-3 mr-1" />
            {mode}
          </Button>
        ))}
        
        {["full-time", "part-time", "contract"].map((type) => (
          <Button
            key={type}
            variant={filters.jobType.includes(type) ? "default" : "outline"}
            size="sm"
            onClick={() => {
              const newJobType = filters.jobType.includes(type)
                ? filters.jobType.filter(t => t !== type)
                : [...filters.jobType, type];
              setFilters({ ...filters, jobType: newJobType });
            }}
            className="capitalize"
          >
            {type.replace("-", " ")}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default JobSearch;