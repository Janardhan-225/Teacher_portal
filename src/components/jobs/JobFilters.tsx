import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { JobFiltersType } from "@/pages/JobBoard";

interface JobFiltersProps {
  filters: JobFiltersType;
  setFilters: (filters: JobFiltersType) => void;
}

const subjects = [
  "Mathematics", "Science", "English", "History", "Geography", 
  "Computer Science", "Physics", "Chemistry", "Biology", "Art",
  "Music", "Physical Education", "Economics", "Psychology"
];

const JobFilters = ({ filters, setFilters }: JobFiltersProps) => {
  const clearAllFilters = () => {
    setFilters({
      subjects: [],
      location: "",
      mode: [],
      salaryRange: [0, 200000],
      jobType: [],
      experience: "all",
      search: "",
      sortBy: "newest"
    });
  };

  const totalActiveFilters = [
    ...filters.subjects,
    ...filters.mode,
    ...filters.jobType,
    filters.location,
    filters.experience === "all" ? "" : filters.experience
  ].filter(Boolean).length + (filters.salaryRange[0] > 0 || filters.salaryRange[1] < 200000 ? 1 : 0);

  return (
    <div className="space-y-6">
      {/* Filter Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Filters</h2>
        {totalActiveFilters > 0 && (
          <div className="flex items-center gap-2">
            <Badge variant="secondary">{totalActiveFilters} active</Badge>
            <Button variant="ghost" size="sm" onClick={clearAllFilters}>
              Clear all
            </Button>
          </div>
        )}
      </div>

      {/* Sort By */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm">Sort By</CardTitle>
        </CardHeader>
        <CardContent>
          <Select value={filters.sortBy} onValueChange={(value) => setFilters({ ...filters, sortBy: value })}>
            <SelectTrigger className="transition-all duration-300 ease-in-out">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="transition-all duration-300 ease-in-out data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%]">
              <SelectItem value="newest">Newest First</SelectItem>
              <SelectItem value="salary-high">Highest Salary</SelectItem>
              <SelectItem value="salary-low">Lowest Salary</SelectItem>
              <SelectItem value="relevant">Most Relevant</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Subjects */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm">Subjects</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {subjects.map((subject) => (
            <div key={subject} className="flex items-center space-x-2 transition-all duration-300 ease-in-out transform hover:scale-[1.02]">
              <Checkbox
                id={subject}
                checked={filters.subjects.includes(subject)}
                onCheckedChange={(checked) => {
                  if (checked) {
                    setFilters({ ...filters, subjects: [...filters.subjects, subject] });
                  } else {
                    setFilters({ ...filters, subjects: filters.subjects.filter(s => s !== subject) });
                  }
                }}
              />
              <label htmlFor={subject} className="text-sm cursor-pointer flex-1">
                {subject}
              </label>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Job Type */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm">Job Type</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {["full-time", "part-time", "contract"].map((type) => (
            <div key={type} className="flex items-center space-x-2">
              <Checkbox
                id={type}
                checked={filters.jobType.includes(type)}
                onCheckedChange={(checked) => {
                  if (checked) {
                    setFilters({ ...filters, jobType: [...filters.jobType, type] });
                  } else {
                    setFilters({ ...filters, jobType: filters.jobType.filter(t => t !== type) });
                  }
                }}
              />
              <label htmlFor={type} className="text-sm cursor-pointer flex-1 capitalize">
                {type.replace("-", " ")}
              </label>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Teaching Mode */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm">Teaching Mode</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {["online", "offline", "hybrid"].map((mode) => (
            <div key={mode} className="flex items-center space-x-2">
              <Checkbox
                id={mode}
                checked={filters.mode.includes(mode)}
                onCheckedChange={(checked) => {
                  if (checked) {
                    setFilters({ ...filters, mode: [...filters.mode, mode] });
                  } else {
                    setFilters({ ...filters, mode: filters.mode.filter(m => m !== mode) });
                  }
                }}
              />
              <label htmlFor={mode} className="text-sm cursor-pointer flex-1 capitalize">
                {mode}
              </label>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Salary Range */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm">Salary Range (Annual)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Slider
            value={filters.salaryRange}
            onValueChange={(value) => setFilters({ ...filters, salaryRange: value as [number, number] })}
            max={200000}
            min={0}
            step={5000}
            className="w-full"
          />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>₹{filters.salaryRange[0].toLocaleString()}</span>
            <span>₹{filters.salaryRange[1].toLocaleString()}</span>
          </div>
        </CardContent>
      </Card>

      {/* Experience Required */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm">Experience Required</CardTitle>
        </CardHeader>
        <CardContent>
          <Select value={filters.experience} onValueChange={(value) => setFilters({ ...filters, experience: value })}>
            <SelectTrigger>
              <SelectValue placeholder="Any experience" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Any experience</SelectItem>
              <SelectItem value="entry">Entry Level (0-2 years)</SelectItem>
              <SelectItem value="mid">Mid Level (3-5 years)</SelectItem>
              <SelectItem value="senior">Senior Level (5+ years)</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>
    </div>
  );
};

export default JobFilters;