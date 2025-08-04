import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Star, ThumbsUp, MessageSquare, Filter } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface Review {
  id: string;
  studentName: string;
  studentAvatar: string;
  rating: number;
  comment: string;
  date: string;
  helpful: number;
  subject?: string;
}

interface TeacherReviewsProps {
  reviews: Review[];
  rating: number;
  reviewCount: number;
}

// Mock reviews data
const mockReviews: Review[] = [
  {
    id: "1",
    studentName: "Emily Chen",
    studentAvatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=50&h=50&fit=crop&crop=face",
    rating: 5,
    comment: "Dr. Johnson is an exceptional mathematics teacher. She helped me understand calculus concepts that I struggled with for months. Her teaching style is clear, patient, and engaging. Highly recommend!",
    date: "2024-01-10",
    helpful: 12,
    subject: "Calculus"
  },
  {
    id: "2",
    studentName: "Marcus Williams",
    studentAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face",
    rating: 5,
    comment: "Excellent physics tutor! Made complex topics easy to understand. My grades improved significantly after just a few sessions.",
    date: "2024-01-08",
    helpful: 8,
    subject: "Physics"
  },
  {
    id: "3",
    studentName: "Sarah Thompson",
    studentAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop&crop=face",
    rating: 4,
    comment: "Very knowledgeable and professional. The online sessions were well-structured and interactive. Would definitely book again!",
    date: "2024-01-05",
    helpful: 15,
    subject: "Mathematics"
  },
  {
    id: "4",
    studentName: "David Park",
    studentAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=50&h=50&fit=crop&crop=face",
    rating: 5,
    comment: "Amazing teacher! She helped me prepare for my SAT and I scored 150 points higher than my practice tests. Thank you!",
    date: "2024-01-03",
    helpful: 20,
    subject: "SAT Prep"
  }
];

export const TeacherReviews = ({ rating, reviewCount }: TeacherReviewsProps) => {
  const [reviews] = useState<Review[]>(mockReviews);
  const [sortBy, setSortBy] = useState("newest");
  const [showAll, setShowAll] = useState(false);

  const displayedReviews = showAll ? reviews : reviews.slice(0, 3);

  const getRatingDistribution = () => {
    const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    reviews.forEach(review => {
      distribution[review.rating as keyof typeof distribution]++;
    });
    return distribution;
  };

  const distribution = getRatingDistribution();
  const totalReviews = reviews.length;

  return (
    <Card className="category-card">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Star className="w-5 h-5 text-primary" />
            Reviews & Ratings
          </CardTitle>
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-32">
              <Filter className="w-4 h-4" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest</SelectItem>
              <SelectItem value="oldest">Oldest</SelectItem>
              <SelectItem value="highest">Highest Rated</SelectItem>
              <SelectItem value="helpful">Most Helpful</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Overall Rating */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Rating Summary */}
          <div className="text-center space-y-2">
            <div className="text-4xl font-bold text-primary">{rating}</div>
            <div className="flex items-center justify-center gap-1">
              {Array.from({ length: 5 }, (_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < Math.floor(rating) 
                      ? "text-amber-400 fill-current" 
                      : "text-muted-foreground"
                  }`}
                />
              ))}
            </div>
            <div className="text-sm text-muted-foreground">
              Based on {reviewCount} reviews
            </div>
          </div>

          {/* Rating Distribution */}
          <div className="space-y-2">
            {[5, 4, 3, 2, 1].map((stars) => (
              <div key={stars} className="flex items-center gap-2 text-sm">
                <span className="w-8">{stars}</span>
                <Star className="w-4 h-4 text-amber-400" />
                <div className="flex-1 bg-muted rounded-full h-2">
                  <div
                    className="bg-amber-400 h-2 rounded-full transition-all"
                    style={{
                      width: `${totalReviews > 0 ? (distribution[stars as keyof typeof distribution] / totalReviews) * 100 : 0}%`
                    }}
                  />
                </div>
                <span className="w-8 text-muted-foreground">
                  {distribution[stars as keyof typeof distribution]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Individual Reviews */}
        <div className="space-y-4">
          {displayedReviews.map((review) => (
            <div key={review.id} className="border border-border rounded-lg p-4 space-y-3">
              {/* Review Header */}
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className="w-10 h-10">
                    <AvatarImage src={review.studentAvatar} alt={review.studentName} />
                    <AvatarFallback>
                      {review.studentName.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-medium">{review.studentName}</div>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center">
                        {Array.from({ length: 5 }, (_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < review.rating 
                                ? "text-amber-400 fill-current" 
                                : "text-muted-foreground"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {new Date(review.date).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
                {review.subject && (
                  <Badge variant="outline" className="text-xs">
                    {review.subject}
                  </Badge>
                )}
              </div>

              {/* Review Content */}
              <p className="text-muted-foreground leading-relaxed">
                {review.comment}
              </p>

              {/* Review Actions */}
              <div className="flex items-center justify-between pt-2">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-muted-foreground hover:text-foreground"
                >
                  <ThumbsUp className="w-4 h-4 mr-1" />
                  Helpful ({review.helpful})
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-muted-foreground hover:text-foreground"
                >
                  <MessageSquare className="w-4 h-4 mr-1" />
                  Reply
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Show More/Less Button */}
        {reviews.length > 3 && (
          <div className="text-center">
            <Button
              variant="outline"
              onClick={() => setShowAll(!showAll)}
            >
              {showAll ? "Show Less" : `Show All ${reviews.length} Reviews`}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};