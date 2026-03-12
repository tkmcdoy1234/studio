'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Plus, Info, Heart, Calendar as CalendarIcon, CheckCircle2 } from 'lucide-react';
import { mockLeaveCredits as initialCredits, mockLeaveRequests as initialRequests, LeaveRequest } from '@/lib/mock-data';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { differenceInDays, parseISO } from 'date-fns';

export default function LeavesPage() {
  const { toast } = useToast();
  const [requests, setRequests] = useState(initialRequests);
  const [credits, setCredits] = useState(initialCredits);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    type: '',
    startDate: '',
    endDate: '',
    reason: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.type || !formData.startDate || !formData.endDate || !formData.reason) {
      toast({
        variant: 'destructive',
        title: 'Missing information',
        description: 'Please fill out all fields before submitting.',
      });
      return;
    }

    // Validation for Wellness Leave (3-day limit)
    if (formData.type === 'Wellness Leave') {
      const start = parseISO(formData.startDate);
      const end = parseISO(formData.endDate);
      const days = differenceInDays(end, start) + 1;

      if (days > 3) {
        toast({
          variant: 'destructive',
          title: 'Policy Violation',
          description: 'Wellness Leave cannot exceed 3 consecutive days.',
        });
        return;
      }
    }

    const newRequest: LeaveRequest = {
      id: `LR${Math.floor(Math.random() * 1000)}`,
      employeeId: 'EMP001',
      employeeName: 'Maria Santos',
      type: formData.type,
      startDate: formData.startDate,
      endDate: formData.endDate,
      status: 'Pending',
      reason: formData.reason,
    };

    setRequests([newRequest, ...requests]);
    setIsDialogOpen(false);
    setFormData({ type: '', startDate: '', endDate: '', reason: '' });

    toast({
      title: 'Request Submitted',
      description: 'Your leave application has been sent for approval.',
    });
  };

  const renderRequestTable = (filteredRequests: LeaveRequest[]) => (
    <div className="rounded-md border overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50">
            <TableHead className="font-bold">Leave Type</TableHead>
            <TableHead className="font-bold">Duration</TableHead>
            <TableHead className="font-bold">Status</TableHead>
            <TableHead className="font-bold">Approved Date</TableHead>
            <TableHead className="font-bold">Reason</TableHead>
            <TableHead className="text-right font-bold">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredRequests.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                No records found.
              </TableCell>
            </TableRow>
          ) : (
            filteredRequests.map((req) => (
              <TableRow key={req.id} className="hover:bg-muted/20 transition-colors">
                <TableCell className="font-medium">{req.type}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <CalendarIcon className="h-3 w-3 text-muted-foreground" />
                    <span className="text-xs">{req.startDate} to {req.endDate}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge 
                    variant={req.status === 'Approved' ? 'default' : req.status === 'Pending' ? 'secondary' : 'destructive'}
                    className={req.status === 'Approved' ? 'bg-accent text-white hover:bg-accent' : ''}
                  >
                    {req.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  {req.status === 'Approved' && req.approvedDate ? (
                    <div className="flex items-center gap-2 text-accent font-medium text-xs">
                      <CheckCircle2 className="h-3 w-3" />
                      {req.approvedDate}
                    </div>
                  ) : (
                    <span className="text-muted-foreground text-xs">—</span>
                  )}
                </TableCell>
                <TableCell className="max-w-[200px] truncate text-muted-foreground italic text-xs">
                  "{req.reason}"
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-primary/10 hover:text-primary">
                    <Info className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-primary font-headline">Leave Management</h1>
          <p className="text-muted-foreground mt-1">Manage your applications and check your balances.</p>
        </div>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary hover:bg-primary/90 text-white font-medium">
              <Plus className="h-4 w-4 mr-2" /> New Request
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle className="font-headline text-xl text-primary">File New Leave</DialogTitle>
              <DialogDescription>
                Submit a new leave application. Ensure you have enough credits available.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="type">Leave Type</Label>
                <Select onValueChange={(value) => setFormData({ ...formData, type: value })}>
                  <SelectTrigger id="type">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    {credits.map((c) => (
                      <SelectItem key={c.type} value={c.type}>
                        {c.type} ({c.balance} remaining)
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="startDate">Start Date</Label>
                  <Input
                    id="startDate"
                    type="date"
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="endDate">End Date</Label>
                  <Input
                    id="endDate"
                    type="date"
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="reason">Reason for Application</Label>
                <Textarea
                  id="reason"
                  placeholder="Provide a brief explanation..."
                  className="min-h-[100px]"
                  onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                />
              </div>
              <DialogFooter>
                <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                  Submit Application
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Alert className="bg-primary/5 border-primary/20">
          <Info className="h-4 w-4 text-primary" />
          <AlertTitle className="text-primary font-bold">Leave Accrual Policy</AlertTitle>
          <AlertDescription className="text-sm">
            As per LGU policy, regular employees earn <strong>1.2 leave credits</strong> per month of service, automatically credited at the end of each billing cycle.
          </AlertDescription>
        </Alert>

        <Alert className="bg-accent/5 border-accent/20">
          <Heart className="h-4 w-4 text-accent" />
          <AlertTitle className="text-accent font-bold">Wellness Leave Note</AlertTitle>
          <AlertDescription className="text-sm">
            Only <strong>3 consecutive days</strong> are allowed to be availed at a time for Wellness Leave requests.
          </AlertDescription>
        </Alert>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
        {credits.map((credit) => (
          <Card key={credit.type} className="border-none shadow-sm bg-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">{credit.type}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">{credit.balance}</div>
              <div className="text-[10px] text-muted-foreground mt-1 uppercase font-semibold">Available</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle className="font-headline text-xl">Application History</CardTitle>
          <CardDescription>Track the status of your recent leave applications.</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="mb-4">
              <TabsTrigger value="all">All Requests</TabsTrigger>
              <TabsTrigger value="pending">Pending</TabsTrigger>
              <TabsTrigger value="approved">Approved</TabsTrigger>
            </TabsList>
            <TabsContent value="all">
              {renderRequestTable(requests)}
            </TabsContent>
            <TabsContent value="pending">
              {renderRequestTable(requests.filter(r => r.status === 'Pending'))}
            </TabsContent>
            <TabsContent value="approved">
              {renderRequestTable(requests.filter(r => r.status === 'Approved'))}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
