import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  GraduationCap, 
  Award, 
  Building, 
  Calendar,
  ExternalLink,
  Shield,
  CheckCircle
} from "lucide-react";

interface ExperienceItem {
  title: string;
  organization: string;
  period: string;
  description: string;
}

interface Certificate {
  name: string;
  issuer: string;
  year: string;
  verified: boolean;
}

interface TeacherExperienceProps {
  experience: ExperienceItem[];
  certificates: Certificate[];
}

export const TeacherExperience = ({ experience, certificates }: TeacherExperienceProps) => {
  return (
    <div className="space-y-6">
      {/* Experience Timeline */}
      <Card className="category-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building className="w-5 h-5 text-primary" />
            Professional Experience
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {experience.map((exp, index) => (
              <div key={index} className="relative pl-8">
                {/* Timeline Line */}
                {index < experience.length - 1 && (
                  <div className="absolute left-2 top-8 w-0.5 h-16 bg-border" />
                )}
                
                {/* Timeline Dot */}
                <div className="absolute left-0 top-2 w-4 h-4 bg-primary rounded-full border-2 border-background shadow-sm" />
                
                {/* Experience Content */}
                <div className="space-y-2">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-semibold text-lg">{exp.title}</h4>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Building className="w-4 h-4" />
                        <span>{exp.organization}</span>
                      </div>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      <Calendar className="w-3 h-3 mr-1" />
                      {exp.period}
                    </Badge>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Certifications & Education */}
      <Card className="category-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-primary" />
            Education & Certifications
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {certificates.map((cert, index) => (
              <div
                key={index}
                className="p-4 border border-border rounded-lg hover:shadow-md transition-shadow bg-gradient-to-br from-background to-muted/20"
              >
                <div className="space-y-3">
                  {/* Certificate Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-2">
                      <Award className="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-sm leading-tight">
                          {cert.name}
                        </h4>
                        <p className="text-muted-foreground text-xs">
                          {cert.issuer}
                        </p>
                      </div>
                    </div>
                    {cert.verified && (
                      <div className="flex items-center gap-1">
                        <Shield className="w-4 h-4 text-success" />
                        <CheckCircle className="w-3 h-3 text-success" />
                      </div>
                    )}
                  </div>

                  {/* Certificate Details */}
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary" className="text-xs">
                      {cert.year}
                    </Badge>
                    {cert.verified && (
                      <Button variant="ghost" size="sm" className="h-auto p-1 text-xs">
                        <ExternalLink className="w-3 h-3 mr-1" />
                        Verify
                      </Button>
                    )}
                  </div>

                  {/* Verification Status */}
                  <div className="flex items-center gap-2 text-xs">
                    {cert.verified ? (
                      <div className="flex items-center gap-1 text-success">
                        <CheckCircle className="w-3 h-3" />
                        <span>Verified</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <span>Pending Verification</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Additional Info */}
          <div className="mt-6 p-4 bg-primary/5 rounded-lg border border-primary/20">
            <div className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-primary mt-0.5" />
              <div className="space-y-1">
                <h4 className="font-medium text-sm">Background Verified</h4>
                <p className="text-xs text-muted-foreground">
                  All credentials have been verified through our comprehensive background check process.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};