import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  Star, 
  MessageSquare, 
  Calendar, 
  TrendingUp,
  Award,
  Users,
  BookOpen
} from "lucide-react";

export const TeacherReviewsManager = () => {
  const [replyingTo, setReplyingTo] = useState<number | null>(null);
  const [replyText, setReplyText] = useState("");

  const reviewStats = {
    averageRating: 4.9,
    totalReviews: 127,
    fiveStars: 98,
    fourStars: 22,
    threeStars: 5,
    twoStars: 2,
    oneStars: 0
  };

  const reviews = [
    {
      id: 1,
      student: "Sarah Johnson",
      avatar: "/placeholder.svg",
      rating: 5,
      date: "Feb 12, 2024",
      subject: "Mathematics",
      institute: "Central High School",
      comment: "Professor Anderson is an amazing teacher! His explanations are clear and he makes complex topics easy to understand. I went from struggling with calculus to actually enjoying it.",
      hasReply: false,
      verified: true
    },
    {
      id: 2,
      student: "Michael Chen",
      avatar: "/placeholder.svg",
      rating: 5,
      date: "Feb 10, 2024",
      subject: "Physics",
      institute: "Springfield Academy",
      comment: "Best physics teacher I've ever had. The lab sessions were particularly helpful and Prof. Anderson always made time for extra questions.",
      hasReply: true,
      reply: "Thank you Michael! I'm glad the lab sessions helped. Keep up the great work in physics!",
      verified: true
    },
    {
      id: 3,
      student: "Emma Davis",
      avatar: "/placeholder.svg",
      rating: 4,
      date: "Feb 8, 2024",
      subject: "Chemistry",
      institute: "Tech Institute",
      comment: "Great teacher with excellent knowledge. Sometimes the pace was a bit fast, but overall very satisfied with the learning experience.",
      hasReply: false,
      verified: true
    },
    {
      id: 4,
      student: "David Wilson",
      avatar: "/placeholder.svg",
      rating: 5,
      date: "Feb 5, 2024",
      subject: "Mathematics",
      institute: "Central High School",
      comment: "Professor Anderson helped me prepare for my college entrance exams. His teaching methods are effective and he's very patient with questions.",
      hasReply: true,
      reply: "I'm so proud of your progress David! Best of luck with your college applications.",
      verified: true
    },
    {
      id: 5,
      student: "Lisa Brown",
      avatar: "/placeholder.svg",
      rating: 5,
      date: "Feb 3, 2024",
      subject: "Physics",
      institute: "Springfield Academy",
      comment: "Exceptional teacher! Made physics concepts crystal clear. The real-world examples really helped me understand the practical applications.",
      hasReply: false,
      verified: true
    }
  ];

  const handleReply = (reviewId: number) => {
    // Handle reply submission
    setReplyingTo(null);
    setReplyText("");
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < rating ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"
        }`}
      />
    ));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Reviews & Ratings</h1>
          <p className="text-muted-foreground">Manage student feedback and build your reputation.</p>
        </div>
      </div>

      {/* Review Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Average Rating</p>
                <div className="flex items-center gap-2">
                  <p className="text-2xl font-bold text-foreground">{reviewStats.averageRating}</p>
                  <div className="flex">{renderStars(5)}</div>
                </div>
                <p className="text-xs text-muted-foreground mt-1">Based on {reviewStats.totalReviews} reviews</p>
              </div>
              <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Star className="h-6 w-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Reviews</p>
                <p className="text-2xl font-bold text-foreground">{reviewStats.totalReviews}</p>
                <Badge variant="secondary" className="mt-1 text-xs">
                  +8 this month
                </Badge>
              </div>
              <div className="h-12 w-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                <MessageSquare className="h-6 w-6 text-secondary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">5-Star Reviews</p>
                <p className="text-2xl font-bold text-foreground">{reviewStats.fiveStars}</p>
                <Badge variant="secondary" className="mt-1 text-xs">
                  {Math.round((reviewStats.fiveStars / reviewStats.totalReviews) * 100)}%
                </Badge>
              </div>
              <div className="h-12 w-12 bg-accent/10 rounded-lg flex items-center justify-center">
                <Award className="h-6 w-6 text-accent" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Response Rate</p>
                <p className="text-2xl font-bold text-foreground">94%</p>
                <Badge variant="secondary" className="mt-1 text-xs">
                  Great response
                </Badge>
              </div>
              <div className="h-12 w-12 bg-success/10 rounded-lg flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-success" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Rating Distribution */}
      <Card>
        <CardHeader>
          <CardTitle>Rating Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[5, 4, 3, 2, 1].map((stars) => {
              const count = stars === 5 ? reviewStats.fiveStars :
                           stars === 4 ? reviewStats.fourStars :
                           stars === 3 ? reviewStats.threeStars :
                           stars === 2 ? reviewStats.twoStars : reviewStats.oneStars;
              const percentage = (count / reviewStats.totalReviews) * 100;
              
              return (
                <div key={stars} className="flex items-center gap-4">
                  <div className="flex items-center gap-1 w-16">
                    <span className="text-sm">{stars}</span>
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  </div>
                  <div className="flex-1 bg-muted rounded-full h-2">
                    <div 
                      className="bg-primary rounded-full h-2" 
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="text-sm font-medium w-8">{count}</span>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Recent Reviews */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Reviews</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {reviews.map((review) => (
              <div key={review.id} className="border-b border-border pb-6 last:border-b-0">
                <div className="flex items-start gap-4">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={review.avatar} alt={review.student} />
                    <AvatarFallback>{review.student.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="font-semibold text-foreground">{review.student}</h4>
                      {review.verified && (
                        <Badge variant="outline" className="text-xs">
                          Verified
                        </Badge>
                      )}
                      <div className="flex">{renderStars(review.rating)}</div>
                    </div>
                    
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                      <div className="flex items-center gap-1">
                        <BookOpen className="h-4 w-4" />
                        {review.subject}
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        {review.institute}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {review.date}
                      </div>
                    </div>
                    
                    <p className="text-foreground mb-3">{review.comment}</p>
                    
                    {review.hasReply && (
                      <div className="bg-muted/50 p-3 rounded-lg mb-3">
                        <p className="text-sm font-medium text-muted-foreground mb-1">Your reply:</p>
                        <p className="text-sm text-foreground">{review.reply}</p>
                      </div>
                    )}
                    
                    {replyingTo === review.id ? (
                      <div className="space-y-3">
                        <Textarea
                          placeholder="Write your reply..."
                          value={replyText}
                          onChange={(e) => setReplyText(e.target.value)}
                        />
                        <div className="flex gap-2">
                          <Button size="sm" onClick={() => handleReply(review.id)}>
                            Post Reply
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline" 
                            onClick={() => setReplyingTo(null)}
                          >
                            Cancel
                          </Button>
                        </div>
                      </div>
                    ) : (
                      !review.hasReply && (
                        <Button 
                          size="sm" 
                          variant="outline" 
                          onClick={() => setReplyingTo(review.id)}
                          className="gap-1"
                        >
                          <MessageSquare className="h-3 w-3" />
                          Reply
                        </Button>
                      )
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};