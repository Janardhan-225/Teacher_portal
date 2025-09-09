import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Transaction } from '@/lib/types';
import { Download, MoreHorizontal } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const mockTransactions: Transaction[] = [
  {
    transaction_id: 'txn_001',
    user_id: 'usr_123',
    type: 'booking',
    amount: 50.00,
    currency: 'USD',
    status: 'completed',
    transactionDate: new Date('2024-03-15T10:00:00Z'),
  },
  {
    transaction_id: 'txn_002',
    user_id: 'usr_124',
    type: 'payout',
    amount: 45.00,
    currency: 'USD',
    status: 'pending',
    transactionDate: new Date('2024-03-14T12:30:00Z'),
  },
  {
    transaction_id: 'txn_003',
    user_id: 'usr_125',
    type: 'refund',
    amount: 25.00,
    currency: 'USD',
    status: 'completed',
    transactionDate: new Date('2024-03-13T15:45:00Z'),
  },
  {
    transaction_id: 'txn_004',
    user_id: 'usr_123',
    type: 'subscription',
    amount: 10.00,
    currency: 'USD',
    status: 'failed',
    transactionDate: new Date('2024-03-12T08:00:00Z'),
  },
  {
    transaction_id: 'txn_005',
    user_id: 'usr_126',
    type: 'payout',
    amount: 70.00,
    currency: 'USD',
    status: 'disputed',
    transactionDate: new Date('2024-03-11T09:15:00Z'),
  },
];

const PaymentsBilling: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'booking' | 'payout' | 'refund' | 'subscription'>('all');
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'completed' | 'failed' | 'disputed'>('all');

  const filteredTransactions = mockTransactions.filter(transaction => {
    const matchesSearch = transaction.transaction_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          transaction.user_id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || transaction.type === filterType;
    const matchesStatus = filterStatus === 'all' || transaction.status === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  const handleApprovePayout = (transactionId: string) => {
    console.log(`Approve payout: ${transactionId}`);
    // Implement actual payout approval logic
  };

  const handleDisputePayout = (transactionId: string) => {
    console.log(`Dispute payout: ${transactionId}`);
    // Implement actual payout dispute logic
  };

  const handleInitiateRefund = (transactionId: string) => {
    console.log(`Initiate refund for: ${transactionId}`);
    // Implement actual refund initiation logic
  };

  const handleExportData = () => {
    console.log('Exporting billing data...');
    // Implement data export logic (e.g., generate CSV)
    alert('Billing data exported! (Check console for mock action)');
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold mb-4">Payments & Billing</h2>

      <div className="flex justify-between items-center">
        <div className="flex space-x-4">
          <Input 
            placeholder="Search by transaction ID or user ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="max-w-sm"
          />
          <Select value={filterType} onValueChange={(value: 'all' | 'booking' | 'payout' | 'refund' | 'subscription') => setFilterType(value)}>
            <SelectTrigger className="w-[180px] transition-all duration-300 ease-in-out">
              <SelectValue placeholder="Filter by Type" />
            </SelectTrigger>
            <SelectContent className="transition-all duration-300 ease-in-out data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%]">
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="booking">Booking</SelectItem>
              <SelectItem value="payout">Payout</SelectItem>
              <SelectItem value="refund">Refund</SelectItem>
              <SelectItem value="subscription">Subscription</SelectItem>
            </SelectContent>
          </Select>
          <Select value={filterStatus} onValueChange={(value: 'all' | 'pending' | 'completed' | 'failed' | 'disputed') => setFilterStatus(value)}>
            <SelectTrigger className="w-[180px] transition-all duration-300 ease-in-out">
              <SelectValue placeholder="Filter by Status" />
            </SelectTrigger>
            <SelectContent className="transition-all duration-300 ease-in-out data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%]">
            <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="failed">Failed</SelectItem>
              <SelectItem value="disputed">Disputed</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button onClick={handleExportData}><Download className="mr-2 h-4 w-4" /> Export Data</Button>
      </div>

      <Card variant="glass">
        <CardHeader>
          <CardTitle>Transaction Log</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Transaction ID</TableHead>
                  <TableHead>User ID</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Currency</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTransactions.map((transaction) => (
                  <TableRow key={transaction.transaction_id}>
                    <TableCell className="font-medium">{transaction.transaction_id}</TableCell>
                    <TableCell>{transaction.user_id}</TableCell>
                    <TableCell>{transaction.type}</TableCell>
                    <TableCell>{transaction.amount.toFixed(2)}</TableCell>
                    <TableCell>{transaction.currency}</TableCell>
                    <TableCell>
                      <Badge variant={
                        transaction.status === 'completed' ? 'default' :
                        transaction.status === 'pending' ? 'secondary' :
                        transaction.status === 'disputed' ? 'outline' :
                        'destructive'
                      }>
                        {transaction.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{transaction.transactionDate.toLocaleDateString()}</TableCell>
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
                          {transaction.type === 'payout' && transaction.status === 'pending' && (
                            <DropdownMenuItem onClick={() => handleApprovePayout(transaction.transaction_id)}>
                              Approve Payout
                            </DropdownMenuItem>
                          )}
                          {transaction.type === 'payout' && transaction.status === 'completed' && (
                            <DropdownMenuItem onClick={() => handleDisputePayout(transaction.transaction_id)}>
                              Dispute Payout
                            </DropdownMenuItem>
                          )}
                          {transaction.type === 'booking' && (
                            <DropdownMenuItem onClick={() => handleInitiateRefund(transaction.transaction_id)}>
                              Initiate Refund
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem onClick={() => console.log(`View details: ${transaction.transaction_id}`)}>
                            View Details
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

export default PaymentsBilling;
