import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal } from "lucide-react";
import { Job } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const mockJobs: Job[] = [
  {
    job_id: 'job_1',
    institute_id: 'inst_1',
    title: 'High School Math Teacher',
    description: 'Seeking a passionate math teacher for grades 9-12.',
    status: 'active',
    postedDate: new Date('2024-03-01'),
    applicationsCount: 15,
  },
  {
    job_id: 'job_2',
    institute_id: 'inst_2',
    title: 'Primary School English Teacher',
    description: 'Energetic teacher needed for English classes, grades 1-5.',
    status: 'pending',
    postedDate: new Date('2024-03-05'),
    applicationsCount: 8,
  },
  {
    job_id: 'job_3',
    institute_id: 'inst_1',
    title: 'Physics Lecturer',
    description: 'University level physics lecturer required.',
    status: 'flagged',
    postedDate: new Date('2024-02-20'),
    applicationsCount: 22,
  },
  {
    job_id: 'job_4',
    institute_id: 'inst_3',
    title: 'Art & Craft Instructor',
    description: 'Part-time instructor for creative art workshops.',
    status: 'closed',
    postedDate: new Date('2024-01-15'),
    applicationsCount: 5,
  },
];

const JobManagement: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'pending' | 'flagged' | 'closed'>('all');

  const filteredJobs = mockJobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          job.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || job.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const handleApprove = (jobId: string) => {
    console.log(`Approve job: ${jobId}`);
    // Implement actual approve logic here
  };

  const handleFlag = (jobId: string) => {
    console.log(`Flag job: ${jobId}`);
    // Implement actual flag logic here
  };

  const handleEdit = (jobId: string) => {
    console.log(`Edit job: ${jobId}`);
    // Implement actual edit logic here
  };

  const handleRemove = (jobId: string) => {
    console.log(`Remove job: ${jobId}`);
    // Implement actual remove logic here
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Job Management</h2>
        <Button>Post New Job</Button>
      </div>

      <Card variant="glass">
        <CardHeader>
          <CardTitle>All Jobs</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex space-x-4">
            <Input 
              placeholder="Search jobs by title or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="max-w-sm"
            />
            <Select value={filterStatus} onValueChange={(value: 'all' | 'active' | 'pending' | 'flagged' | 'closed') => setFilterStatus(value)}>
              <SelectTrigger className="w-[180px] transition-all duration-300 ease-in-out">
                <SelectValue placeholder="Filter by Status" />
              </SelectTrigger>
              <SelectContent className="transition-all duration-300 ease-in-out data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%]">
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="flagged">Flagged</SelectItem>
                <SelectItem value="closed">Closed</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Job Title</TableHead>
                  <TableHead>Institute ID</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Posted Date</TableHead>
                  <TableHead>Applications</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredJobs.map((job) => (
                  <TableRow key={job.job_id}>
                    <TableCell className="font-medium">{job.title}</TableCell>
                    <TableCell>{job.institute_id}</TableCell>
                    <TableCell>
                      <Badge variant={job.status === 'active' ? 'default' : job.status === 'pending' ? 'secondary' : job.status === 'flagged' ? 'destructive' : 'outline'}>
                        {job.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{job.postedDate.toLocaleDateString()}</TableCell>
                    <TableCell>{job.applicationsCount}</TableCell>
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
                          {job.status === 'pending' && (
                            <DropdownMenuItem onClick={() => handleApprove(job.job_id)}>
                              Approve Job
                            </DropdownMenuItem>
                          )}
                          {job.status !== 'flagged' && (
                            <DropdownMenuItem onClick={() => handleFlag(job.job_id)}>
                              Flag Job
                            </DropdownMenuItem>
                          )}
                          {job.status !== 'closed' && (
                            <DropdownMenuItem onClick={() => handleEdit(job.job_id)}>
                              Edit Job
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem onClick={() => handleRemove(job.job_id)}>
                            Remove Job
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
    </div>
  );
};

export default JobManagement;
