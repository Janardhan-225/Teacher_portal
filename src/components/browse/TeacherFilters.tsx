import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, X } from "lucide-react";
import { FilterState } from "@/pages/BrowseTeachers";

interface TeacherFiltersProps {
  filters: FilterState;
  onFiltersChange: (filters: Partial<FilterState>) => void;
}

const subjects = [
  "Mathematics", "Science", "English", "Programming", "Physics", "Chemistry",
  "Biology", "History", "Geography", "Music", "Art", "Languages"
];

const experienceLevels = [
  "0-1 years", "2-5 years", "6-10 years", "10+ years"
];

export const TeacherFilters = ({ filters, onFiltersChange }: TeacherFiltersProps) => {
  const handleSubjectChange = (subject: string, checked: boolean) => {
    const newSubjects = checked
      ? [...filters.subjects, subject]
      : filters.subjects.filter(s => s !== subject);
    onFiltersChange({ subjects: newSubjects });
  };

  const handleModeChange = (mode: string, checked: boolean) => {
    const newModes = checked
      ? [...filters.mode, mode]
      : filters.mode.filter(m => m !== mode);
    onFiltersChange({ mode: newModes });
  };

  const handleExperienceChange = (experience: string, checked: boolean) => {
    const newExperience = checked
      ? [...filters.experience, experience]
      : filters.experience.filter(e => e !== experience);
    onFiltersChange({ experience: newExperience });
  };

  const clearAllFilters = () => {
    onFiltersChange({
      subjects: [],
      mode: [],
      priceRange: [0, 100],
      experience: [],
      rating: 0,
      sortBy: "relevance"
    });
  };

  const hasActiveFilters = filters.subjects.length > 0 || 
                          filters.mode.length > 0 || 
                          filters.experience.length > 0 || 
                          filters.rating > 0 ||
                          filters.priceRange[0] > 0 || 
                          filters.priceRange[1] < 100;

  return (
    <div className="space-y-6">
      {/* Active Filters */}
      {hasActiveFilters && (
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm">Active Filters</CardTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={clearAllFilters}
                className="h-auto p-0 text-xs text-muted-foreground hover:text-destructive"
              >
                Clear All
              </Button>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex flex-wrap gap-2">
              {filters.subjects.map(subject => (
                <Badge key={subject} variant="secondary" className="text-xs">
                  {subject}
                  <X 
                    className="w-3 h-3 ml-1 cursor-pointer" 
                    onClick={() => handleSubjectChange(subject, false)}
                  />
                </Badge>
              ))}
              {filters.mode.map(mode => (
                <Badge key={mode} variant="secondary" className="text-xs">
                  {mode}
                  <X 
                    className="w-3 h-3 ml-1 cursor-pointer" 
                    onClick={() => handleModeChange(mode, false)}
                  />
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Sort By */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm">Sort By</CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <Select value={filters.sortBy} onValueChange={(value) => onFiltersChange({ sortBy: value })}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="relevance">Relevance</SelectItem>
              <SelectItem value="rating">Highest Rated</SelectItem>
              <SelectItem value="price-low">Price: Low to High</SelectItem>
              <SelectItem value="price-high">Price: High to Low</SelectItem>
              <SelectItem value="experience">Most Experienced</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Subjects */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm">Subjects</CardTitle>
        </CardHeader>
        <CardContent className="pt-0 space-y-3">
          {subjects.map(subject => (
            <div key={subject} className="flex items-center space-x-2">
              <Checkbox
                id={subject}
                checked={filters.subjects.includes(subject)}
                onCheckedChange={(checked) => handleSubjectChange(subject, checked as boolean)}
              />
              <label htmlFor={subject} className="text-sm cursor-pointer flex-1">
                {subject}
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
        <CardContent className="pt-0 space-y-3">
          {["online", "offline", "hybrid"].map(mode => (
            <div key={mode} className="flex items-center space-x-2">
              <Checkbox
                id={mode}
                checked={filters.mode.includes(mode)}
                onCheckedChange={(checked) => handleModeChange(mode, checked as boolean)}
              />
              <label htmlFor={mode} className="text-sm cursor-pointer flex-1 capitalize">
                {mode === "offline" ? "In-Person" : mode}
              </label>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Price Range */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm">Price per Hour</CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="space-y-4">
            <Slider
              value={filters.priceRange}
              onValueChange={(value) => onFiltersChange({ priceRange: value as [number, number] })}
              max={100}
              min={0}
              step={5}
              className="w-full"
            />
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>${filters.priceRange[0]}</span>
              <span>${filters.priceRange[1]}+</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Experience */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm">Experience</CardTitle>
        </CardHeader>
        <CardContent className="pt-0 space-y-3">
          {experienceLevels.map(level => (
            <div key={level} className="flex items-center space-x-2">
              <Checkbox
                id={level}
                checked={filters.experience.includes(level)}
                onCheckedChange={(checked) => handleExperienceChange(level, checked as boolean)}
              />
              <label htmlFor={level} className="text-sm cursor-pointer flex-1">
                {level}
              </label>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Minimum Rating */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm">Minimum Rating</CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="space-y-2">
            {[4, 3, 2, 1].map(rating => (
              <div
                key={rating}
                className="flex items-center space-x-2 cursor-pointer hover:bg-muted/50 p-2 rounded-md"
                onClick={() => onFiltersChange({ rating: filters.rating === rating ? 0 : rating })}
              >
                <Checkbox
                  id={`rating-${rating}`}
                  checked={filters.rating === rating}
                />
                <div className="flex items-center space-x-1">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < rating 
                          ? "text-amber-400 fill-current" 
                          : "text-muted-foreground"
                      }`}
                    />
                  ))}
                  <span className="text-sm text-muted-foreground ml-1">& up</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};