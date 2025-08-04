import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Globe, 
  Award, 
  Users, 
  Clock, 
  PlayCircle,
  BookOpen,
  Heart,
  Star
} from "lucide-react";

interface TeacherAboutProps {
  teacher: {
    bio: string;
    languages: string[];
    subjects: string[];
    stats: {
      yearsExperience: number;
      studentsNaught: number;
      completedSessions: number;
    };
  };
}

export const TeacherAbout = ({ teacher }: TeacherAboutProps) => {
  return (
    <div className="space-y-6">
      {/* About Section */}
      <Card className="category-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5 text-primary" />
            About Me
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-muted-foreground leading-relaxed">
            {teacher.bio}
          </p>
          
          {/* Quick Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-border">
            <div className="text-center p-4 bg-primary/5 rounded-lg">
              <Clock className="w-6 h-6 text-primary mx-auto mb-2" />
              <div className="font-semibold">{teacher.stats.yearsExperience} Years</div>
              <div className="text-sm text-muted-foreground">Experience</div>
            </div>
            
            <div className="text-center p-4 bg-secondary/5 rounded-lg">
              <Users className="w-6 h-6 text-secondary mx-auto mb-2" />
              <div className="font-semibold">{teacher.stats.studentsNaught}+</div>
              <div className="text-sm text-muted-foreground">Students Taught</div>
            </div>
            
            <div className="text-center p-4 bg-accent/5 rounded-lg">
              <BookOpen className="w-6 h-6 text-accent mx-auto mb-2" />
              <div className="font-semibold">{teacher.stats.completedSessions}+</div>
              <div className="text-sm text-muted-foreground">Sessions Completed</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Teaching Philosophy */}
      <Card className="category-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-primary" />
            Teaching Philosophy
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <p className="text-muted-foreground">
              I believe that every student has the potential to excel in mathematics and physics. 
              My approach focuses on building strong foundational concepts while making learning 
              engaging through real-world applications and interactive problem-solving.
            </p>
            
            {/* Key Points */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="flex items-start gap-3">
                <Star className="w-4 h-4 text-amber-400 mt-1 flex-shrink-0" />
                <div>
                  <div className="font-medium">Personalized Learning</div>
                  <div className="text-sm text-muted-foreground">
                    Adapted to each student's learning style
                  </div>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Star className="w-4 h-4 text-amber-400 mt-1 flex-shrink-0" />
                <div>
                  <div className="font-medium">Real-World Applications</div>
                  <div className="text-sm text-muted-foreground">
                    Connect theory to practical examples
                  </div>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Star className="w-4 h-4 text-amber-400 mt-1 flex-shrink-0" />
                <div>
                  <div className="font-medium">Interactive Methods</div>
                  <div className="text-sm text-muted-foreground">
                    Engaging problem-solving sessions
                  </div>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Star className="w-4 h-4 text-amber-400 mt-1 flex-shrink-0" />
                <div>
                  <div className="font-medium">Continuous Support</div>
                  <div className="text-sm text-muted-foreground">
                    Available for questions between sessions
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Specializations */}
      <Card className="category-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="w-5 h-5 text-primary" />
            My Specializations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <h4 className="font-medium">Academic Levels</h4>
              <div className="flex flex-wrap gap-2">
                {["High School", "College Prep", "University", "Graduate"].map((level) => (
                  <Badge key={level} variant="outline">{level}</Badge>
                ))}
              </div>
            </div>
            
            <div className="space-y-3">
              <h4 className="font-medium">Exam Preparation</h4>
              <div className="flex flex-wrap gap-2">
                {["SAT", "ACT", "AP Calculus", "GRE"].map((exam) => (
                  <Badge key={exam} variant="outline">{exam}</Badge>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};