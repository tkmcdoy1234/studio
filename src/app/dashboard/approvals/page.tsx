import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check, X, User, Calendar, MessageSquare } from 'lucide-react';
import { pendingApprovals } from '@/lib/mock-data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export default function ApprovalsPage() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div>
        <h1 className="text-3xl font-bold text-primary font-headline">Approvals Workflow</h1>
        <p className="text-muted-foreground mt-1">Review and action pending requests from your department.</p>
      </div>

      <div className="flex gap-4 border-b pb-4">
        <Button variant="ghost" className="bg-primary/10 text-primary font-bold">Leaves (2)</Button>
        <Button variant="ghost" className="text-muted-foreground">Attendance Adjustments (0)</Button>
        <Button variant="ghost" className="text-muted-foreground">Overtime (0)</Button>
      </div>

      <div className="grid gap-6">
        {pendingApprovals.map((approval) => (
          <Card key={approval.id} className="shadow-sm border-l-4 border-l-primary overflow-hidden">
            <CardContent className="p-0">
              <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12 border">
                    <AvatarImage src={`https://picsum.photos/seed/${approval.employeeId}/200/200`} />
                    <AvatarFallback>{approval.employeeName.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="text-lg font-bold text-primary font-headline">{approval.employeeName}</h3>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1"><User className="h-3 w-3" /> EMP-{approval.employeeId}</span>
                      <Badge variant="outline" className="text-[10px] uppercase font-bold tracking-wider">{approval.type}</Badge>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-1 md:items-end">
                  <div className="flex items-center gap-2 font-semibold">
                    <Calendar className="h-4 w-4 text-primary" />
                    <span>{approval.startDate} — {approval.endDate}</span>
                  </div>
                  <div className="text-sm text-muted-foreground">Total: 5 working days</div>
                </div>
              </div>

              <div className="bg-muted/30 p-6 flex flex-col gap-3">
                <div className="flex gap-2">
                  <MessageSquare className="h-4 w-4 text-muted-foreground mt-1 shrink-0" />
                  <p className="text-sm italic text-muted-foreground">"{approval.reason}"</p>
                </div>
              </div>
            </CardContent>
            <CardFooter className="p-4 bg-white flex justify-end gap-3 border-t">
              <Button variant="outline" className="border-red-500 text-red-500 hover:bg-red-50 h-10 px-6 font-semibold">
                <X className="h-4 w-4 mr-2" /> Deny
              </Button>
              <Button className="bg-primary hover:bg-primary/90 text-white h-10 px-6 font-semibold shadow-md">
                <Check className="h-4 w-4 mr-2" /> Approve Request
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {pendingApprovals.length === 0 && (
        <div className="py-20 flex flex-col items-center text-center space-y-4">
          <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center">
            <Check className="h-8 w-8 text-muted-foreground" />
          </div>
          <div className="space-y-1">
            <h3 className="text-xl font-bold font-headline">All Caught Up!</h3>
            <p className="text-muted-foreground">There are no pending approvals requiring your attention.</p>
          </div>
        </div>
      )}
    </div>
  );
}