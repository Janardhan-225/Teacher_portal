import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, Users, Clock, Award } from "lucide-react";

interface TeacherStatsProps {
  stats: {
    yearsExperience: number;
    studentsNaught: number;
    completedSessions: number;
  };
}

export const TeacherStats = ({ stats }: TeacherStatsProps) => {
  return (
    <Card className="category-card">
      <CardHeader>
        <CardTitle className="text-lg">Quick Stats</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between p-3 bg-primary/5 rounded-lg">
          <div className="flex items-center gap-3">
            <Clock className="w-5 h-5 text-primary" />
            <span className="font-medium">Experience</span>
          </div>
          <span className="font-bold text-primary">{stats.yearsExperience} years</span>
        </div>
        
        <div className="flex items-center justify-between p-3 bg-secondary/5 rounded-lg">
          <div className="flex items-center gap-3">
            <Users className="w-5 h-5 text-secondary" />
            <span className="font-medium">Students</span>
          </div>
          <span className="font-bold text-secondary">{stats.studentsNaught}+</span>
        </div>
        
        <div className="flex items-center justify-between p-3 bg-accent/5 rounded-lg">
          <div className="flex items-center gap-3">
            <TrendingUp className="w-5 h-5 text-accent" />
            <span className="font-medium">Sessions</span>
          </div>
          <span className="font-bold text-accent">{stats.completedSessions}+</span>
        </div>
        
        <div className="flex items-center justify-between p-3 bg-success/5 rounded-lg">
          <div className="flex items-center gap-3">
            <Award className="w-5 h-5 text-success" />
            <span className="font-medium">Success Rate</span>
          </div>
          <span className="font-bold text-success">98%</span>
        </div>
      </CardContent>
    </Card>
  );
};