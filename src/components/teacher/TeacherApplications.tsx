import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Building, 
  MapPin, 
  Clock, 
  DollarSign,
  Calendar,
  Eye,
  X,
  MessageSquare,
  FileText
} from "lucide-react";

export const TeacherApplications = () => {
  const applications = [
    {
      id: 1,
      jobTitle: "Senior Mathematics Teacher",
      institute: "Central High School",
      instituteAvatar: "/placeholder.svg",
      location: "New York, NY",
      salary: "$60,000 - $75,000",
      type: "Full-time",
      appliedDate: "Feb 10, 2024",
      status: "interview_scheduled",
      interviewDate: "Feb 18, 2024",
      interviewTime: "2:00 PM",
      subjects: ["Algebra", "Calculus", "Geometry"]
    },
    {
      id: 2,
      jobTitle: "Physics Lab Instructor",
      institute: "Springfield Academy",
      instituteAvatar: "/placeholder.svg",
      location: "California, CA",
      salary: "$45,000 - $55,000",
      type: "Part-time",
      appliedDate: "Feb 8, 2024",
      status: "under_review",
      subjects: ["Physics", "Lab Sciences"]
    },
    {
      id: 3,
      jobTitle: "Chemistry Teacher",
      institute: "Tech Institute",
      instituteAvatar: "/placeholder.svg",
      location: "Texas, TX",
      salary: "$50,000 - $65,000",
      type: "Contract",
      appliedDate: "Feb 5, 2024",
      status: "applied",
      subjects: ["Chemistry", "Organic Chemistry"]
    },
    {
      id: 4,
      jobTitle: "Math Tutor",
      institute: "Learning Center Plus",
      instituteAvatar: "/placeholder.svg",
      location: "Remote",
      salary: "$25 - $35/hour",
      type: "Part-time",
      appliedDate: "Jan 28, 2024",
      status: "rejected",
      subjects: ["Basic Math", "Pre-Algebra"]
    },
    {
      id: 5,
      jobTitle: "Advanced Physics Teacher",
      institute: "Elite Academy",
      instituteAvatar: "/placeholder.svg",
      location: "Florida, FL",
      salary: "$70,000 - $85,000",
      type: "Full-time",
      appliedDate: "Jan 25, 2024",
      status: "hired",
      startDate: "March 1, 2024",
      subjects: ["Advanced Physics", "AP Physics"]
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "hired": return "default";
      case "interview_scheduled": return "secondary";
      case "under_review": return "outline";
      case "applied": return "outline";
      case "rejected": return "destructive";
      default: return "outline";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "hired": return "Hired";
      case "interview_scheduled": return "Interview Scheduled";
      case "under_review": return "Under Review";
      case "applied": return "Applied";
      case "rejected": return "Rejected";
      default: return status;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Job Applications</h1>
          <p className="text-muted-foreground">Track your job applications and interview status.</p>
        </div>
      </div>

      <div className="space-y-4">
        {applications.map((application) => (
          <Card key={application.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4 flex-1">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={application.instituteAvatar} alt={application.institute} />
                    <AvatarFallback>{application.institute.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-semibold text-foreground">{application.jobTitle}</h3>
                      <Badge variant={getStatusColor(application.status)}>
                        {getStatusText(application.status)}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center gap-1 mb-2">
                      <Building className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm font-medium text-foreground">{application.institute}</span>
                    </div>
                    
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {application.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <DollarSign className="h-4 w-4" />
                        {application.salary}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {application.type}
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 mb-3">
                      {application.subjects.map((subject, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {subject}
                        </Badge>
                      ))}
                    </div>
                    
                    <p className="text-sm text-muted-foreground">
                      Applied on {application.appliedDate}
                    </p>
                    
                    {application.status === "interview_scheduled" && (
                      <div className="mt-2 p-3 bg-secondary/10 rounded-lg">
                        <div className="flex items-center gap-2 text-sm">
                          <Calendar className="h-4 w-4 text-primary" />
                          <span className="font-medium">Interview scheduled:</span>
                          <span>{application.interviewDate} at {application.interviewTime}</span>
                        </div>
                      </div>
                    )}
                    
                    {application.status === "hired" && (
                      <div className="mt-2 p-3 bg-primary/10 rounded-lg">
                        <div className="flex items-center gap-2 text-sm">
                          <Calendar className="h-4 w-4 text-primary" />
                          <span className="font-medium">Start date:</span>
                          <span>{application.startDate}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="flex flex-col gap-2 ml-4">
                  <Button size="sm" variant="outline" className="gap-1">
                    <Eye className="h-3 w-3" />
                    View Job
                  </Button>
                  
                  {application.status === "applied" || application.status === "under_review" ? (
                    <>
                      <Button size="sm" variant="outline" className="gap-1">
                        <MessageSquare className="h-3 w-3" />
                        Message
                      </Button>
                      <Button size="sm" variant="outline" className="gap-1 text-destructive">
                        <X className="h-3 w-3" />
                        Withdraw
                      </Button>
                    </>
                  ) : application.status === "interview_scheduled" ? (
                    <>
                      <Button size="sm" variant="outline" className="gap-1">
                        <MessageSquare className="h-3 w-3" />
                        Message
                      </Button>
                      <Button size="sm" variant="outline" className="gap-1">
                        <FileText className="h-3 w-3" />
                        Interview Details
                      </Button>
                    </>
                  ) : application.status === "hired" ? (
                    <Button size="sm" variant="outline" className="gap-1">
                      <FileText className="h-3 w-3" />
                      View Contract
                    </Button>
                  ) : (
                    <Button size="sm" variant="outline" className="gap-1">
                      <MessageSquare className="h-3 w-3" />
                      Contact
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};