import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Plus, Info, Sparkles } from 'lucide-react';
import { mockLeaveCredits, mockLeaveRequests } from '@/lib/mock-data';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function LeavesPage() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-primary font-headline">Leave Management</h1>
          <p className="text-muted-foreground mt-1">Manage your applications and check your balances.</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90 text-white font-medium">
          <Plus className="h-4 w-4 mr-2" /> New Request
        </Button>
      </div>

      <Alert className="bg-primary/5 border-primary/20">
        <Info className="h-4 w-4 text-primary" />
        <AlertTitle className="text-primary font-bold">Leave Accrual Policy</AlertTitle>
        <AlertDescription className="text-sm">
          As per LGU policy, regular employees earn <strong>1.2 leave credits</strong> per month of service, automatically credited at the end of each billing cycle.
        </AlertDescription>
      </Alert>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {mockLeaveCredits.map((credit) => (
          <Card key={credit.type} className="border-none shadow-sm bg-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{credit.type}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">{credit.balance}</div>
              <div className="text-xs text-muted-foreground mt-1">Remaining from {credit.total} days</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle className="font-headline">Application History</CardTitle>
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
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/50">
                      <TableHead className="font-bold">Leave Type</TableHead>
                      <TableHead className="font-bold">Duration</TableHead>
                      <TableHead className="font-bold">Status</TableHead>
                      <TableHead className="font-bold">Reason</TableHead>
                      <TableHead className="text-right font-bold">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockLeaveRequests.map((req) => (
                      <TableRow key={req.id}>
                        <TableCell className="font-medium">{req.type}</TableCell>
                        <TableCell>
                          {req.startDate} to {req.endDate}
                        </TableCell>
                        <TableCell>
                          <Badge 
                            variant={req.status === 'Approved' ? 'default' : req.status === 'Pending' ? 'secondary' : 'destructive'}
                            className={req.status === 'Approved' ? 'bg-accent text-white' : ''}
                          >
                            {req.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="max-w-[200px] truncate">{req.reason}</TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <Info className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
