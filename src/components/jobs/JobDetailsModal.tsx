import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { 
  MapPin, 
  Clock, 
  Users, 
  DollarSign, 
  CheckCircle,
  Building,
  Calendar,
  Monitor
} from "lucide-react";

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

interface JobDetailsModalProps {
  job: Job;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onApply: () => void;
}

const JobDetailsModal = ({ job, open, onOpenChange, onApply }: JobDetailsModalProps) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getModeIcon = (mode: string) => {
    switch (mode) {
      case "online":
        return <Monitor className="h-4 w-4" />;
      case "offline":
        return <Building className="h-4 w-4" />;
      case "hybrid":
        return <Users className="h-4 w-4" />;
      default:
        return <MapPin className="h-4 w-4" />;
    }
  };

  const getExperienceText = (exp: string) => {
    switch (exp) {
      case "entry":
        return "Entry Level (0-2 years)";
      case "mid":
        return "Mid Level (3-5 years)";
      case "senior":
        return "Senior Level (5+ years)";
      default:
        return "Any experience level";
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-start gap-4">
            <Avatar className="h-16 w-16">
              <AvatarImage src={job.instituteLogo} alt={job.institute} />
              <AvatarFallback>{job.institute.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <DialogTitle className="text-2xl font-bold mb-2">{job.title}</DialogTitle>
              <p className="text-lg text-muted-foreground font-medium mb-2">{job.institute}</p>
              <div className="flex items-center gap-4 flex-wrap">
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{job.location}</span>
                </div>
                <div className="flex items-center gap-1">
                  {getModeIcon(job.mode)}
                  <span className="text-sm capitalize">{job.mode}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm capitalize">{job.jobType.replace("-", " ")}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">Posted {formatDate(job.datePosted)}</span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <Badge 
                className={
                  job.status === "open" 
                    ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                    : job.status === "interviewing"
                    ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                    : "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
                }
              >
                {job.status.charAt(0).toUpperCase() + job.status.slice(1)}
              </Badge>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Salary */}
          <div className="bg-primary/5 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign className="h-5 w-5 text-primary" />
              <h3 className="text-lg font-semibold">Compensation</h3>
            </div>
            <p className="text-2xl font-bold text-primary">{job.salary}</p>
            <p className="text-sm text-muted-foreground">Annual salary</p>
          </div>

          {/* Job Description */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Job Description</h3>
            <p className="text-muted-foreground leading-relaxed">{job.description}</p>
          </div>

          {/* Subjects */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Subjects</h3>
            <div className="flex flex-wrap gap-2">
              {job.subjects.map((subject) => (
                <Badge key={subject} variant="secondary">
                  {subject}
                </Badge>
              ))}
            </div>
          </div>

          {/* Requirements */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Requirements</h3>
            <ul className="space-y-2">
              {job.requirements.map((requirement, index) => (
                <li key={index} className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">{requirement}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Experience Level */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Experience Required</h3>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span>{getExperienceText(job.experience)}</span>
            </div>
          </div>

          <Separator />

          {/* Action Buttons */}
          <div className="flex gap-3 justify-end">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Close
            </Button>
            <Button 
              onClick={() => {
                onApply();
                onOpenChange(false);
              }}
              disabled={job.status === "closed"}
              className="px-8"
            >
              Apply for this Position
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default JobDetailsModal;