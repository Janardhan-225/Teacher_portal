import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AuditLog } from '@/lib/types';
import { Badge } from '@/components/ui/badge';

const mockAuditLogs: AuditLog[] = [
  {
    log_id: 'log_001',
    admin_id: 'admin_xyz',
    action: 'User Suspended',
    target_id: 'usr_123',
    target_type: 'user',
    timestamp: new Date('2024-03-25T10:30:00Z'),
    details: { username: 'john.doe', reason: 'Violation of terms' },
  },
  {
    log_id: 'log_002',
    admin_id: 'admin_abc',
    action: 'Job Approved',
    target_id: 'job_456',
    target_type: 'job',
    timestamp: new Date('2024-03-24T14:15:00Z'),
    details: { jobTitle: 'Science Teacher', approvedBy: 'admin_abc' },
  },
  {
    log_id: 'log_003',
    admin_id: 'admin_xyz',
    action: 'Site Setting Change',
    target_id: 'site_settings_1',
    target_type: 'setting',
    timestamp: new Date('2024-03-23T09:00:00Z'),
    details: { setting: 'maintenanceMode', oldValue: false, newValue: true },
  },
  {
    log_id: 'log_004',
    admin_id: 'admin_def',
    action: 'Content Rejected',
    target_id: 'rev_789',
    target_type: 'content',
    timestamp: new Date('2024-03-22T16:45:00Z'),
    details: { contentType: 'review', reason: 'Spam content' },
  },
];

const AuditLogs: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'user' | 'job' | 'content' | 'setting' | 'payment'>('all');
  const [filterAdmin, setFilterAdmin] = useState<'all' | string>('all');

  const availableAdmins = Array.from(new Set(mockAuditLogs.map(log => log.admin_id)));

  const filteredLogs = mockAuditLogs.filter(log => {
    const matchesSearch = log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          log.target_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          JSON.stringify(log.details).toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || log.target_type === filterType;
    const matchesAdmin = filterAdmin === 'all' || log.admin_id === filterAdmin;
    return matchesSearch && matchesType && matchesAdmin;
  });

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold mb-4">Audit Logs</h2>

      <div className="flex space-x-4">
        <Input 
          placeholder="Search by action, target ID, or details..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-sm"
        />
        <Select value={filterType} onValueChange={(value: 'all' | 'user' | 'job' | 'content' | 'setting' | 'payment') => setFilterType(value)}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Filter by Target Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="user">User</SelectItem>
            <SelectItem value="job">Job</SelectItem>
            <SelectItem value="content">Content</SelectItem>
            <SelectItem value="setting">Setting</SelectItem>
            <SelectItem value="payment">Payment</SelectItem>
          </SelectContent>
        </Select>
        <Select value={filterAdmin} onValueChange={(value) => setFilterAdmin(value)}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Filter by Admin" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Admins</SelectItem>
            {availableAdmins.map(adminId => (
              <SelectItem key={adminId} value={adminId}>{adminId}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Audit Logs</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Log ID</TableHead>
                <TableHead>Admin ID</TableHead>
                <TableHead>Action</TableHead>
                <TableHead>Target Type</TableHead>
                <TableHead>Target ID</TableHead>
                <TableHead>Timestamp</TableHead>
                <TableHead>Details</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLogs.map(log => (
                <TableRow key={log.log_id}>
                  <TableCell className="font-medium">{log.log_id}</TableCell>
                  <TableCell>{log.admin_id}</TableCell>
                  <TableCell>{log.action}</TableCell>
                  <TableCell><Badge variant="secondary">{log.target_type}</Badge></TableCell>
                  <TableCell>{log.target_id}</TableCell>
                  <TableCell>{log.timestamp.toLocaleString()}</TableCell>
                  <TableCell className="max-w-[300px] truncate text-xs text-muted-foreground">{JSON.stringify(log.details)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default AuditLogs;
