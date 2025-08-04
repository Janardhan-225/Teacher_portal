import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, MapPin, Monitor, Users } from "lucide-react";
import { FilterState } from "@/pages/BrowseTeachers";

interface TeacherSearchProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  filters: FilterState;
  onFiltersChange: (filters: Partial<FilterState>) => void;
}

export const TeacherSearch = ({ 
  searchQuery, 
  onSearchChange, 
  filters, 
  onFiltersChange 
}: TeacherSearchProps) => {
  const [location, setLocation] = useState("");
  const [mode, setMode] = useState("");

  return (
    <div className="bg-card rounded-2xl p-6 shadow-lg border border-border/50 animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Search Input */}
        <div className="md:col-span-2 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
          <Input
            placeholder="Search for subjects, topics, or teacher names..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10 h-12 search-input text-base"
          />
        </div>

        {/* Location */}
        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5 z-10" />
          <Input
            placeholder="Location (for offline)"
            value={location}
            onChange={(e) => {
              setLocation(e.target.value);
              onFiltersChange({ location: e.target.value });
            }}
            className="pl-10 h-12 search-input"
          />
        </div>

        {/* Mode Selection */}
        <Select value={mode} onValueChange={(value) => {
          setMode(value);
          onFiltersChange({ mode: value ? [value] : [] });
        }}>
          <SelectTrigger className="h-12">
            <div className="flex items-center gap-2">
              {mode === "online" ? (
                <Monitor className="w-4 h-4" />
              ) : mode === "offline" ? (
                <Users className="w-4 h-4" />
              ) : null}
              <SelectValue placeholder="Teaching Mode" />
            </div>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="online">
              <div className="flex items-center gap-2">
                <Monitor className="w-4 h-4" />
                Online Sessions
              </div>
            </SelectItem>
            <SelectItem value="offline">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                In-Person
              </div>
            </SelectItem>
            <SelectItem value="hybrid">
              <div className="flex items-center gap-2">
                <Monitor className="w-4 h-4 opacity-50" />
                <Users className="w-4 h-4 opacity-50" />
                Both
              </div>
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Quick Search Buttons */}
      <div className="flex flex-wrap gap-2 mt-4">
        {["Mathematics", "Science", "English", "Programming", "Music", "Art"].map((subject) => (
          <Button
            key={subject}
            variant="outline"
            size="sm"
            onClick={() => onSearchChange(subject)}
            className="text-sm hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            {subject}
          </Button>
        ))}
      </div>
    </div>
  );
};