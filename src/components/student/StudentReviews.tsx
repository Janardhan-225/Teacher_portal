import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Star,
  MessageSquare,
  Calendar,
  Edit,
  Trash2,
  Send
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

export const StudentReviews = () => {
  const [selectedRating, setSelectedRating] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [editingReview, setEditingReview] = useState<number | null>(null);
  const { toast } = useToast();

  const myReviews = [
    {
      id: 1,
      teacher: "Dr. Sarah Chen",
      subject: "Mathematics",
      rating: 5,
      comment: "Excellent teacher! Very patient and explains concepts clearly. The session was extremely helpful for understanding calculus.",
      date: "2024-01-10",
      teacherAvatar: "/placeholder.svg",
      sessionDate: "2024-01-08",
      teacherResponse: "Thank you for the wonderful feedback! I'm glad I could help you with calculus concepts."
    },
    {
      id: 2,
      teacher: "Prof. Michael Rodriguez",
      subject: "Physics",
      rating: 4,
      comment: "Great knowledge of quantum mechanics. Could have used more practical examples, but overall very good session.",
      date: "2024-01-08",
      teacherAvatar: "/placeholder.svg",
      sessionDate: "2024-01-05",
      teacherResponse: null
    },
    {
      id: 3,
      teacher: "Dr. James Wilson",
      subject: "Biology",
      rating: 5,
      comment: "Amazing teacher! Made complex biology concepts easy to understand. Highly recommend!",
      date: "2024-01-05",
      teacherAvatar: "/placeholder.svg",
      sessionDate: "2024-01-03",
      teacherResponse: "Thank you so much! It was a pleasure working with you."
    }
  ];

  const pendingReviews = [
    {
      id: 4,
      teacher: "Dr. Emily Watson",
      subject: "Chemistry",
      sessionDate: "2024-01-12",
      teacherAvatar: "/placeholder.svg"
    },
    {
      id: 5,
      teacher: "Prof. Lisa Chang",
      subject: "Computer Science",
      sessionDate: "2024-01-10",
      teacherAvatar: "/placeholder.svg"
    }
  ];

  const handleSubmitReview = (teacherId: number) => {
    if (selectedRating === 0) {
      toast({
        title: "Please select a rating",
        description: "Rating is required to submit a review",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Review submitted!",
      description: "Thank you for your feedback",
    });
    
    setSelectedRating(0);
    setReviewText("");
  };

  const handleEditReview = (reviewId: number) => {
    setEditingReview(reviewId);
    // In a real app, you'd populate the form with existing review data
  };

  const handleDeleteReview = (reviewId: number) => {
    toast({
      title: "Review deleted",
      description: "Your review has been removed",
    });
  };

  const renderStarRating = (rating: number, interactive = false, onRatingChange?: (rating: number) => void) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`h-5 w-5 ${
              star <= rating
                ? "fill-yellow-400 text-yellow-400"
                : "text-gray-300"
            } ${interactive ? "cursor-pointer hover:text-yellow-400" : ""}`}
            onClick={() => interactive && onRatingChange?.(star)}
          />
        ))}
      </div>
    );
  };

  const renderReviewCard = (review: any) => (
    <Card key={review.id} className="hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <Avatar className="h-12 w-12">
            <AvatarImage src={review.teacherAvatar} alt={review.teacher} />
            <AvatarFallback>{review.teacher.split(' ').map((n: string) => n[0]).join('')}</AvatarFallback>
          </Avatar>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-semibold">{review.teacher}</h3>
                <Badge variant="secondary" className="mt-1">
                  {review.subject}
                </Badge>
              </div>
              
              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleEditReview(review.id)}
                >
                  <Edit className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleDeleteReview(review.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
            
            <div className="flex items-center gap-2 mt-2">
              {renderStarRating(review.rating)}
              <span className="text-sm text-muted-foreground">
                Session: {review.sessionDate}
              </span>
            </div>
            
            <p className="mt-3 text-sm leading-relaxed">{review.comment}</p>
            
            <div className="flex items-center gap-2 mt-3 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4" />
              Reviewed on {review.date}
            </div>
            
            {review.teacherResponse && (
              <div className="mt-4 p-3 bg-muted rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <MessageSquare className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium">Teacher Response</span>
                </div>
                <p className="text-sm text-muted-foreground">{review.teacherResponse}</p>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );

  const renderPendingReviewCard = (review: any) => (
    <Card key={review.id} className="border-orange-200 bg-orange-50/50">
      <CardContent className="p-6">
        <div className="flex items-center gap-4">
          <Avatar className="h-12 w-12">
            <AvatarImage src={review.teacherAvatar} alt={review.teacher} />
            <AvatarFallback>{review.teacher.split(' ').map((n: string) => n[0]).join('')}</AvatarFallback>
          </Avatar>
          
          <div className="flex-1">
            <h3 className="font-semibold">{review.teacher}</h3>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant="secondary">{review.subject}</Badge>
              <span className="text-sm text-muted-foreground">
                Session: {review.sessionDate}
              </span>
            </div>
          </div>
          
          <Dialog>
            <DialogTrigger asChild>
              <Button>Leave Review</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>Leave a Review for {review.teacher}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Rating</label>
                  {renderStarRating(selectedRating, true, setSelectedRating)}
                </div>
                
                <div>
                  <label className="text-sm font-medium mb-2 block">Your Review</label>
                  <Textarea
                    placeholder="Share your experience with this teacher..."
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    rows={4}
                  />
                </div>
                
                <Button 
                  onClick={() => handleSubmitReview(review.id)}
                  className="w-full"
                  disabled={selectedRating === 0}
                >
                  <Send className="h-4 w-4 mr-2" />
                  Submit Review
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Reviews & Ratings</h2>
          <p className="text-muted-foreground">Manage your teacher reviews and feedback</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <Card>
          <CardContent className="p-6 text-center">
            <div className="text-2xl font-bold text-primary">{myReviews.length}</div>
            <p className="text-sm text-muted-foreground">Reviews Given</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <div className="text-2xl font-bold text-primary">
              {(myReviews.reduce((sum, review) => sum + review.rating, 0) / myReviews.length).toFixed(1)}
            </div>
            <p className="text-sm text-muted-foreground">Average Rating Given</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <div className="text-2xl font-bold text-orange-600">{pendingReviews.length}</div>
            <p className="text-sm text-muted-foreground">Pending Reviews</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="pending" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="pending">
            Pending Reviews ({pendingReviews.length})
          </TabsTrigger>
          <TabsTrigger value="completed">
            My Reviews ({myReviews.length})
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="pending" className="space-y-4">
          {pendingReviews.length > 0 ? (
            pendingReviews.map(renderPendingReviewCard)
          ) : (
            <Card>
              <CardContent className="p-8 text-center">
                <Star className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No pending reviews</h3>
                <p className="text-muted-foreground">All your sessions have been reviewed</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
        
        <TabsContent value="completed" className="space-y-4">
          {myReviews.length > 0 ? (
            myReviews.map(renderReviewCard)
          ) : (
            <Card>
              <CardContent className="p-8 text-center">
                <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No reviews yet</h3>
                <p className="text-muted-foreground">Start booking sessions to leave reviews</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};