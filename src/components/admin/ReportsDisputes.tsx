import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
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

const mockReports: Report[] = [
  {
    report_id: 'rep_001',
    reportedBy_id: 'usr_student_xyz',
    reportedAgainst_id: 'usr_teacher_abc',
    type: 'session',
    reason: 'Teacher was late and unprepared',
    status: 'open',
    reportedDate: new Date('2024-03-20T10:00:00Z'),
    resolvedDate: undefined,
  },
  {
    report_id: 'rep_002',
    reportedBy_id: 'usr_teacher_abc',
    reportedAgainst_id: 'msg_def',
    type: 'message',
    reason: 'Student sent offensive messages',
    status: 'in_review',
    reportedDate: new Date('2024-03-18T14:30:00Z'),
    resolvedDate: undefined,
  },
  {
    report_id: 'rep_003',
    reportedBy_id: 'usr_student_xyz',
    reportedAgainst_id: 'usr_teacher_abc',
    type: 'user',
    reason: 'Teacher is unresponsive to inquiries',
    status: 'resolved',
    reportedDate: new Date('2024-03-15T09:00:00Z'),
    resolvedDate: new Date('2024-03-17T11:00:00Z'),
  },
  {
    report_id: 'rep_004',
    reportedBy_id: 'usr_institute_ijk',
    reportedAgainst_id: 'job_lmn',
    type: 'content',
    reason: 'Job posting contains misleading information',
    status: 'open',
    reportedDate: new Date('2024-03-22T11:00:00Z'),
    resolvedDate: undefined,
  },
];

const ReportsDisputes: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'session' | 'message' | 'user' | 'content' | 'other'>('all');
  const [filterStatus, setFilterStatus] = useState<'all' | 'open' | 'in_review' | 'resolved' | 'escalated'>('all');
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [resolutionNotes, setResolutionNotes] = useState('');

  const filteredReports = mockReports.filter(report => {
    const matchesSearch = report.report_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          report.reason.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          report.reportedBy_id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || report.type === filterType;
    const matchesStatus = filterStatus === 'all' || report.status === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  const handleViewDetails = (report: Report) => {
    setSelectedReport(report);
    setResolutionNotes(''); // Clear notes when viewing new report
  };

  const handleResolveReport = (reportId: string) => {
    console.log(`Resolving report: ${reportId} with notes: ${resolutionNotes}`);
    // Implement actual resolve logic and update report status
    setSelectedReport(null); // Close details view after action
  };

  const handleEscalateReport = (reportId: string) => {
    console.log(`Escalating report: ${reportId}`);
    // TODO: Implement audit logging for escalation action on backend
    // Implement actual escalation logic
    setSelectedReport(null); // Close details view after action
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold mb-4">Reports & Disputes</h2>

      <div className="flex justify-between items-center">
        <div className="flex space-x-4">
          <Input 
            placeholder="Search by report ID, reason, or user ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="max-w-sm"
          />
          <Select value={filterType} onValueChange={(value: 'all' | 'session' | 'message' | 'user' | 'content' | 'other') => setFilterType(value)}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filter by Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="session">Session</SelectItem>
              <SelectItem value="message">Message</SelectItem>
              <SelectItem value="user">User</SelectItem>
              <SelectItem value="content">Content</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
          <Select value={filterStatus} onValueChange={(value: 'all' | 'open' | 'in_review' | 'resolved' | 'escalated') => setFilterStatus(value)}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filter by Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="open">Open</SelectItem>
              <SelectItem value="in_review">In Review</SelectItem>
              <SelectItem value="resolved">Resolved</SelectItem>
              <SelectItem value="escalated">Escalated</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button onClick={() => console.log('Add new report')}>Add New Report</Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Reports</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Report ID</TableHead>
                  <TableHead>Reported By</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Reason</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Reported Date</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredReports.map((report) => (
                  <TableRow key={report.report_id} className="cursor-pointer hover:bg-muted/50" onClick={() => handleViewDetails(report)}>
                    <TableCell className="font-medium">{report.report_id}</TableCell>
                    <TableCell>{report.reportedBy_id}</TableCell>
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

      {selectedReport && (
        <Card className="fixed inset-0 z-50 overflow-y-auto bg-background/80 backdrop-blur-sm flex items-center justify-center data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" onClick={() => setSelectedReport(null)}>
          <CardContent className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg max-w-2xl w-full mx-4 my-8 relative data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%]" onClick={(e) => e.stopPropagation()}>
            <Button 
              variant="ghost" 
              size="icon" 
              className="absolute top-4 right-4" 
              onClick={() => setSelectedReport(null)}
            >
              ✕
            </Button>
            <h3 className="text-2xl font-bold mb-4">Report Details: {selectedReport.report_id}</h3>
            <div className="grid grid-cols-2 gap-4 text-sm mb-6">
              <p><strong>Reported By:</strong> {selectedReport.reportedBy_id}</p>
              <p><strong>Reported Against:</strong> {selectedReport.reportedAgainst_id}</p>
              <p><strong>Type:</strong> {selectedReport.type}</p>
              <p><strong>Status:</strong> <Badge variant={
                      selectedReport.status === 'open' ? 'destructive' :
                      selectedReport.status === 'in_review' ? 'outline' :
                      selectedReport.status === 'resolved' ? 'default' :
                      'secondary'
                    }>{selectedReport.status}</Badge></p>
              <p><strong>Reported Date:</strong> {selectedReport.reportedDate.toLocaleDateString()}</p>
              <p><strong>Resolved Date:</strong> {selectedReport.resolvedDate?.toLocaleDateString() || 'N/A'}</p>
            </div>
            <div className="mb-6">
              <p className="font-semibold mb-2">Reason:</p>
              <p className="bg-muted p-3 rounded-md">{selectedReport.reason}</p>
            </div>
            {(selectedReport.status === 'open' || selectedReport.status === 'in_review') && (
              <div className="mb-6">
                <p className="font-semibold mb-2">Resolution Notes:</p>
                <Textarea
                  value={resolutionNotes}
                  onChange={(e) => setResolutionNotes(e.target.value)}
                  placeholder="Add resolution notes here..."
                  rows={4}
                />
              </div>
            )}
            <div className="flex justify-end space-x-2">
              {(selectedReport.status === 'open' || selectedReport.status === 'in_review') && (
                <Button onClick={() => handleResolveReport(selectedReport.report_id)}>Resolve Report</Button>
              )}
              {(selectedReport.status === 'open' || selectedReport.status === 'in_review') && (
                <Button variant="destructive" onClick={() => handleEscalateReport(selectedReport.report_id)}>
                  Escalate Report
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default ReportsDisputes;
