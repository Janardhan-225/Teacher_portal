import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Plus, 
  Search, 
  Filter, 
  Eye, 
  Edit, 
  Trash2,
  MapPin,
  Clock,
  DollarSign,
  Users
} from "lucide-react";

export const JobManagement = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const jobs = [
    {
      id: 1,
      title: "Senior Mathematics Teacher",
      subjects: ["Mathematics", "Statistics"],
      location: "New York, NY",
      type: "Full-time",
      salary: "$65,000 - $75,000",
      applications: 12,
      status: "Open",
      postedDate: "2024-01-15",
      mode: "Hybrid"
    },
    {
      id: 2,
      title: "Physics Lab Instructor",
      subjects: ["Physics", "Laboratory"],
      location: "Boston, MA",
      type: "Part-time",
      salary: "$35/hour",
      applications: 8,
      status: "Interviewing",
      postedDate: "2024-01-10",
      mode: "On-site"
    },
    {
      id: 3,
      title: "Chemistry Teacher",
      subjects: ["Chemistry", "Organic Chemistry"],
      location: "Chicago, IL",
      type: "Contract",
      salary: "$55,000",
      applications: 15,
      status: "Closed",
      postedDate: "2024-01-05",
      mode: "Online"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Open": return "default";
      case "Interviewing": return "secondary";
      case "Closed": return "outline";
      default: return "default";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Job Management</h1>
          <p className="text-muted-foreground">Manage your job postings and applications</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Post New Job
        </Button>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search jobs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline" className="gap-2">
              <Filter className="h-4 w-4" />
              Filter
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Jobs Tabs */}
      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="all">All Jobs</TabsTrigger>
          <TabsTrigger value="open">Open</TabsTrigger>
          <TabsTrigger value="interviewing">Interviewing</TabsTrigger>
          <TabsTrigger value="closed">Closed</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {jobs.map((job) => (
            <Card key={job.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-foreground">{job.title}</h3>
                      <Badge variant={getStatusColor(job.status)}>
                        {job.status}
                      </Badge>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 mb-3">
                      {job.subjects.map((subject) => (
                        <Badge key={subject} variant="outline" className="text-xs">
                          {subject}
                        </Badge>
                      ))}
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        <span>{job.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        <span>{job.type}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <DollarSign className="h-4 w-4" />
                        <span>{job.salary}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        <span>{job.applications} applications</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 ml-4">
                    <Button variant="outline" size="sm" className="gap-2">
                      <Eye className="h-4 w-4" />
                      View
                    </Button>
                    <Button variant="outline" size="sm" className="gap-2">
                      <Edit className="h-4 w-4" />
                      Edit
                    </Button>
                    <Button variant="outline" size="sm" className="gap-2 text-destructive hover:text-destructive">
                      <Trash2 className="h-4 w-4" />
                      Delete
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="open">
          {/* Filter jobs by open status */}
          <div className="text-center py-8 text-muted-foreground">
            Open jobs will be displayed here
          </div>
        </TabsContent>

        <TabsContent value="interviewing">
          {/* Filter jobs by interviewing status */}
          <div className="text-center py-8 text-muted-foreground">
            Jobs in interviewing phase will be displayed here
          </div>
        </TabsContent>

        <TabsContent value="closed">
          {/* Filter jobs by closed status */}
          <div className="text-center py-8 text-muted-foreground">
            Closed jobs will be displayed here
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};