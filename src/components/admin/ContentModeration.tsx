import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal } from "lucide-react";
import { Report } from '@/lib/types';

interface TeacherApproval {
  id: string;
  name: string;
  email: string;
  status: 'pending' | 'approved' | 'rejected';
  submissionDate: Date;
}

interface FeaturedTeacher {
  id: string;
  name: string;
  status: 'featured' | 'not_featured';
}

interface ReviewItem {
  id: string;
  author: string;
  content: string;
  rating: number;
  status: 'pending' | 'approved' | 'rejected';
  submissionDate: Date;
}

const mockTeacherApprovals: TeacherApproval[] = [
  { id: 'ta_1', name: 'Alice Johnson', email: 'alice@example.com', status: 'pending', submissionDate: new Date('2024-03-10') },
  { id: 'ta_2', name: 'Bob Williams', email: 'bob@example.com', status: 'approved', submissionDate: new Date('2024-03-05') },
  { id: 'ta_3', name: 'Charlie Brown', email: 'charlie@example.com', status: 'pending', submissionDate: new Date('2024-03-12') },
];

const mockFeaturedTeachers: FeaturedTeacher[] = [
  { id: 'ft_1', name: 'Alice Johnson', status: 'not_featured' },
  { id: 'ft_2', name: 'Bob Williams', status: 'featured' },
];

const mockReviews: ReviewItem[] = [
  { id: 'rev_1', author: 'Student A', content: 'Great teacher, very engaging!', rating: 5, status: 'pending', submissionDate: new Date('2024-03-11') },
  { id: 'rev_2', author: 'Student B', content: 'Classes were a bit slow.', rating: 3, status: 'approved', submissionDate: new Date('2024-03-09') },
  { id: 'rev_3', author: 'Student C', content: 'Very helpful and clear.', rating: 4, status: 'pending', submissionDate: new Date('2024-03-13') },
];

const mockReports: Report[] = [
  { report_id: 'rep_1', reportedBy_id: 'usr_student1', reportedAgainst_id: 'usr_teacher1', type: 'message', reason: 'Inappropriate language', status: 'open', reportedDate: new Date('2024-03-10') },
  { report_id: 'rep_2', reportedBy_id: 'usr_teacher2', reportedAgainst_id: 'usr_student2', type: 'session', reason: 'Student no-show', status: 'resolved', reportedDate: new Date('2024-03-08') },
];

const ContentModeration: React.FC = () => {
  const handleApproveTeacher = (id: string) => {
    console.log(`Approve teacher: ${id}`);
    // Implement approval logic
  };

  const handleRejectTeacher = (id: string) => {
    console.log(`Reject teacher: ${id}`);
    // Implement rejection logic
  };

  const handleFeatureTeacher = (id: string) => {
    console.log(`Feature teacher: ${id}`);
    // Implement feature logic
  };

  const handleUnfeatureTeacher = (id: string) => {
    console.log(`Unfeature teacher: ${id}`);
    // Implement unfeature logic
  };

  const handleApproveReview = (id: string) => {
    console.log(`Approve review: ${id}`);
    // Implement approval logic
  };

  const handleRejectReview = (id: string) => {
    console.log(`Reject review: ${id}`);
    // Implement rejection logic
  };

  const handleResolveReport = (id: string) => {
    console.log(`Resolve report: ${id}`);
    // Implement resolve logic
  };

  const handleViewDetails = (report: Report) => {
    console.log(`View report details for: ${report.report_id}`);
    // Implement navigation or modal for details
  };

  const handleEscalateReport = (id: string) => {
    console.log(`Escalate report: ${id}`);
    // Implement escalation logic
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold mb-4">Content Moderation</h2>

      {/* New Teacher Approvals */}
      <Card variant="glass">
        <CardHeader>
          <CardTitle>New Teacher Approvals</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Submission Date</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockTeacherApprovals.map((teacher) => (
                  <TableRow key={teacher.id}>
                    <TableCell className="font-medium">{teacher.name}</TableCell>
                    <TableCell>{teacher.email}</TableCell>
                    <TableCell><Badge variant={teacher.status === 'pending' ? 'secondary' : 'default'}>{teacher.status}</Badge></TableCell>
                    <TableCell>{teacher.submissionDate.toLocaleDateString()}</TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          {teacher.status === 'pending' && (
                            <>
                              <DropdownMenuItem onClick={() => handleApproveTeacher(teacher.id)}>
                                Approve
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleRejectTeacher(teacher.id)}>
                                Reject
                              </DropdownMenuItem>
                            </>
                          )}
                          <DropdownMenuSeparator />
                          <DropdownMenuItem onClick={() => console.log(`View profile: ${teacher.id}`)}>
                            View Profile
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Featured Teachers */}
      <Card variant="glass">
        <CardHeader>
          <CardTitle>Featured Teachers</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockFeaturedTeachers.map((teacher) => (
                  <TableRow key={teacher.id}>
                    <TableCell className="font-medium">{teacher.name}</TableCell>
                    <TableCell><Badge variant={teacher.status === 'featured' ? 'default' : 'secondary'}>{teacher.status}</Badge></TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          {teacher.status === 'not_featured' ? (
                            <DropdownMenuItem onClick={() => handleFeatureTeacher(teacher.id)}>
                              Mark as Featured
                            </DropdownMenuItem>
                          ) : (
                            <DropdownMenuItem onClick={() => handleUnfeatureTeacher(teacher.id)}>
                              Remove Feature
                            </DropdownMenuItem>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Reviews and Feedback */}
      <Card variant="glass">
        <CardHeader>
          <CardTitle>Reviews and Feedback</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Author</TableHead>
                  <TableHead>Content</TableHead>
                  <TableHead>Rating</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Submission Date</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockReviews.map((review) => (
                  <TableRow key={review.id}>
                    <TableCell className="font-medium">{review.author}</TableCell>
                    <TableCell className="max-w-[200px] truncate">{review.content}</TableCell>
                    <TableCell>{review.rating} / 5</TableCell>
                    <TableCell><Badge variant={review.status === 'pending' ? 'secondary' : 'default'}>{review.status}</Badge></TableCell>
                    <TableCell>{review.submissionDate.toLocaleDateString()}</TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          {review.status === 'pending' && (
                            <>
                              <DropdownMenuItem onClick={() => handleApproveReview(review.id)}>
                                Approve
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleRejectReview(review.id)}>
                                Reject
                              </DropdownMenuItem>
                            </>
                          )}
                          <DropdownMenuItem onClick={() => console.log(`View review: ${review.id}`)}>
                            View Review
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => console.log(`Edit review: ${review.id}`)}>
                            Edit Review
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Reports */}
      <Card variant="glass">
        <CardHeader>
          <CardTitle>Reports</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Report ID</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Reason</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Reported Date</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockReports.map((report) => (
                  <TableRow key={report.report_id} className="cursor-pointer hover:bg-muted/50" onClick={() => handleViewDetails(report)}>
                    <TableCell className="font-medium">{report.report_id}</TableCell>
                    <TableCell>{report.type}</TableCell>
                    <TableCell className="max-w-[200px] truncate">{report.reason}</TableCell>
                    <TableCell>
                      <Badge variant={
                        report.status === 'open' ? 'destructive' :
                        report.status === 'in_review' ? 'outline' :
                        report.status === 'resolved' ? 'default' :
                        'secondary'
                      }>
                        {report.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{report.reportedDate.toLocaleDateString()}</TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0" onClick={(e) => e.stopPropagation()}>
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem onClick={() => handleViewDetails(report)}>
                            View Details
                          </DropdownMenuItem>
                          {report.status === 'open' || report.status === 'in_review' ? (
                            <>
                              <DropdownMenuItem onClick={() => handleResolveReport(report.report_id)}>
                                Resolve
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleEscalateReport(report.report_id)}>
                                Escalate
                              </DropdownMenuItem>
                            </>
                          ) : null}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ContentModeration;
