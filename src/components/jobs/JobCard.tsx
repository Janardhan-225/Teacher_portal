import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Heart, MapPin, Clock, Users, Eye } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import JobDetailsModal from "./JobDetailsModal";
import JobApplicationModal from "./JobApplicationModal";

interface Job {
  id: string;
  title: string;
  institute: string;
  instituteLogo: string;
  description: string;
  subjects: string[];
  salary: string;
  mode: string;
  jobType: string;
  location: string;
  experience: string;
  status: string;
  datePosted: string;
  requirements: string[];
  isBookmarked: boolean;
}

interface JobCardProps {
  job: Job;
}

const JobCard = ({ job }: JobCardProps) => {
  const [isBookmarked, setIsBookmarked] = useState(job.isBookmarked);
  const [showDetails, setShowDetails] = useState(false);
  const [showApplication, setShowApplication] = useState(false);
  const { toast } = useToast();

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked);
    toast({
      title: isBookmarked ? "Removed from bookmarks" : "Added to bookmarks",
      description: isBookmarked ? "Job removed from your saved list" : "Job saved to your bookmarks",
    });
  };

  const handleApply = () => {
    setShowApplication(true);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "open":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "interviewing":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
      case "closed":
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200";
    }
  };

  const getModeIcon = (mode: string) => {
    switch (mode) {
      case "online":
        return "💻";
      case "offline":
        return "🏫";
      case "hybrid":
        return "🔄";
      default:
        return "📍";
    }
  };

  const daysSincePosted = Math.floor((new Date().getTime() - new Date(job.datePosted).getTime()) / (1000 * 60 * 60 * 24));

  return (
    <>
      <Card className="h-full transition-all duration-200 hover:shadow-lg hover-scale group">
        <CardHeader className="pb-4">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-3">
              <Avatar className="h-12 w-12">
                <AvatarImage src={job.instituteLogo} alt={job.institute} />
                <AvatarFallback>{job.institute.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-lg line-clamp-1 group-hover:text-primary transition-colors">
                  {job.title}
                </h3>
                <p className="text-sm text-muted-foreground font-medium">{job.institute}</p>
                <div className="flex items-center gap-2 mt-1">
                  <MapPin className="h-3 w-3 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">{job.location}</span>
                  <span className="text-xs text-muted-foreground">•</span>
                  <span className="text-xs">{getModeIcon(job.mode)} {job.mode}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge className={getStatusColor(job.status)}>
                {job.status.charAt(0).toUpperCase() + job.status.slice(1)}
              </Badge>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleBookmark}
                className="h-8 w-8 p-0"
              >
                <Heart 
                  className={`h-4 w-4 transition-colors ${
                    isBookmarked ? 'fill-red-500 text-red-500' : 'text-muted-foreground hover:text-red-500'
                  }`} 
                />
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground line-clamp-2">
            {job.description}
          </p>

          {/* Subjects */}
          <div className="flex flex-wrap gap-1">
            {job.subjects.slice(0, 3).map((subject) => (
              <Badge key={subject} variant="secondary" className="text-xs">
                {subject}
              </Badge>
            ))}
            {job.subjects.length > 3 && (
              <Badge variant="secondary" className="text-xs">
                +{job.subjects.length - 3} more
              </Badge>
            )}
          </div>

          {/* Job Details */}
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Users className="h-3 w-3 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">Type:</span>
                <span className="text-xs font-medium capitalize">{job.jobType.replace("-", " ")}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-3 w-3 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">Posted:</span>
                <span className="text-xs font-medium">
                  {daysSincePosted === 0 ? "Today" : `${daysSincePosted} day${daysSincePosted > 1 ? 's' : ''} ago`}
                </span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold text-primary">{job.salary}</p>
              <p className="text-xs text-muted-foreground">per year</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 pt-2">
            <Button 
              variant="outline" 
              size="sm" 
              className="flex-1"
              onClick={() => setShowDetails(true)}
            >
              <Eye className="h-3 w-3 mr-1" />
              View Details
            </Button>
            <Button 
              size="sm" 
              className="flex-1"
              onClick={handleApply}
              disabled={job.status === "closed"}
            >
              Apply Now
            </Button>
          </div>
        </CardContent>
      </Card>

      <JobDetailsModal 
        job={job} 
        open={showDetails} 
        onOpenChange={setShowDetails}
        onApply={handleApply}
      />

      <JobApplicationModal
        job={job}
        open={showApplication}
        onOpenChange={setShowApplication}
      />
    </>
  );
};

export default JobCard;