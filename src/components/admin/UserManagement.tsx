import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { User } from '@/lib/types';
import { 
  AlertDialog, 
  AlertDialogAction, 
  AlertDialogCancel, 
  AlertDialogContent, 
  AlertDialogDescription, 
  AlertDialogFooter, 
  AlertDialogHeader, 
  AlertDialogTitle, 
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const mockUsers: User[] = [
  {
    user_id: 'usr_123',
    username: 'john.doe',
    email: 'john.doe@example.com',
    role: 'student',
    status: 'active',
    registrationDate: new Date('2023-01-15'),
    lastActivity: new Date('2024-03-01'),
  },
  {
    user_id: 'usr_124',
    username: 'jane.smith',
    email: 'jane.smith@example.com',
    role: 'teacher',
    status: 'active',
    registrationDate: new Date('2022-11-20'),
    lastActivity: new Date('2024-02-28'),
  },
  {
    user_id: 'usr_125',
    username: 'institute.alpha',
    email: 'alpha@example.com',
    role: 'institute',
    status: 'suspended',
    registrationDate: new Date('2023-03-10'),
    lastActivity: new Date('2024-01-10'),
  },
  {
    user_id: 'usr_126',
    username: 'test.user',
    email: 'test.user@example.com',
    role: 'student',
    status: 'banned',
    registrationDate: new Date('2023-06-01'),
    lastActivity: new Date('2023-06-01'),
  },
];

const UserManagement: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState<'all' | 'teacher' | 'student' | 'institute'>('all');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'suspended' | 'banned'>('all');
  const [userToActOn, setUserToActOn] = useState<User | null>(null);
  const [actionType, setActionType] = useState<'suspend' | 'ban' | null>(null);

  const filteredUsers = mockUsers.filter(user => {
    const matchesSearch = user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = filterRole === 'all' || user.role === filterRole;
    const matchesStatus = filterStatus === 'all' || user.status === filterStatus;
    return matchesSearch && matchesRole && matchesStatus;
  });

  const handleSuspend = (user: User) => {
    setUserToActOn(user);
    setActionType('suspend');
  };

  const handleBan = (user: User) => {
    setUserToActOn(user);
    setActionType('ban');
    // TODO: Implement audit logging for ban action on backend
  };

  const confirmAction = () => {
    if (userToActOn && actionType) {
      if (actionType === 'suspend') {
        console.log(`Suspending user: ${userToActOn.user_id}`);
        // Implement actual suspend logic here (e.g., update user status in mockUsers or call API)
      } else if (actionType === 'ban') {
        console.log(`Banning user: ${userToActOn.user_id}`);
        // Implement actual ban logic here (e.g., update user status in mockUsers or call API)
      }
      setUserToActOn(null);
      setActionType(null);
    }
  };

  const cancelAction = () => {
    setUserToActOn(null);
    setActionType(null);
  };

  const handleResetPassword = (userId: string) => {
    console.log(`Reset password for user: ${userId}`);
    // Implement actual reset password logic here
  };

  const handleImpersonate = (userId: string) => {
    console.log(`Impersonate user: ${userId}`);
    // Implement actual impersonate logic here
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">User Management</h2>
        <Button>Add New User</Button>
      </div>

      <div className="flex space-x-4">
        <Input 
          placeholder="Search users by name or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-sm transition-all duration-300 ease-in-out focus:border-blue-500 focus:shadow-outline-blue"
        />
        <Select value={filterRole} onValueChange={(value: 'all' | 'teacher' | 'student' | 'institute') => setFilterRole(value)}>
          <SelectTrigger className="w-[180px] transition-all duration-300 ease-in-out">
            <SelectValue placeholder="Filter by Role" />
          </SelectTrigger>
          <SelectContent className="transition-all duration-300 ease-in-out data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%]">
            <SelectItem value="all">All Roles</SelectItem>
            <SelectItem value="teacher">Teacher</SelectItem>
            <SelectItem value="student">Student</SelectItem>
            <SelectItem value="institute">Institute</SelectItem>
          </SelectContent>
        </Select>
        <Select value={filterStatus} onValueChange={(value: 'all' | 'active' | 'suspended' | 'banned') => setFilterStatus(value)}>
          <SelectTrigger className="w-[180px] transition-all duration-300 ease-in-out">
            <SelectValue placeholder="Filter by Status" />
          </SelectTrigger>
          <SelectContent className="transition-all duration-300 ease-in-out data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%]">
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="suspended">Suspended</SelectItem>
            <SelectItem value="banned">Banned</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Card variant="glass">
        <CardHeader>
          <CardTitle>All Users</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Username</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Registration Date</TableHead>
                  <TableHead>Last Activity</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.map((user) => (
                  <TableRow key={user.user_id}>
                    <TableCell className="font-medium">{user.username}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell><Badge variant="secondary">{user.role}</Badge></TableCell>
                    <TableCell>
                      <Badge variant={user.status === 'active' ? 'default' : user.status === 'suspended' ? 'outline' : 'destructive'}>
                        {user.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{user.registrationDate.toLocaleDateString()}</TableCell>
                    <TableCell>{user.lastActivity.toLocaleDateString()}</TableCell>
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
                          <DropdownMenuItem onClick={() => console.log(`View user: ${user.user_id}`)}>
                            View User
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => console.log(`Edit user: ${user.user_id}`)}>
                            Edit User
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          {user.status === 'active' && (
                            <DropdownMenuItem onClick={() => handleSuspend(user)}>
                              Suspend User
                            </DropdownMenuItem>
                          )}
                          {user.status !== 'banned' && (
                            <DropdownMenuItem onClick={() => handleBan(user)}>
                              Ban User
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem onClick={() => handleResetPassword(user.user_id)}>
                            Reset Password
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleImpersonate(user.user_id)}>
                            Impersonate User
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

      <AlertDialog open={!!userToActOn} onOpenChange={cancelAction}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will {actionType === 'suspend' ? 'temporarily suspend' : 'permanently ban'} the user 
              <span className="font-bold">{userToActOn?.username} ({userToActOn?.email})</span>.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={confirmAction}
              className={actionType === 'ban' ? 'bg-destructive text-destructive-foreground hover:bg-destructive/90' : ''}
            >
              {actionType === 'suspend' ? 'Confirm Suspend' : 'Confirm Ban'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default UserManagement;
