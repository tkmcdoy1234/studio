import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { CalendarCheck, Clock, FileText, ChevronRight, ArrowUpRight, Users, UserCheck, AlertCircle } from 'lucide-react';
import { mockLeaveCredits, mockAttendance, currentUser, hrStats, pendingApprovals } from '@/lib/mock-data';
import Link from 'next/link';

export default function DashboardPage() {
  const isHR = currentUser.role === 'HR' || currentUser.role === 'Supervisor';

  if (isHR) {
    return <HRDashboard />;
  }

  return <EmployeeDashboard />;
}

function EmployeeDashboard() {
  const currentAttendance = mockAttendance[0];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div>
        <h1 className="text-3xl font-bold text-primary font-headline">Welcome back, {currentUser.name}!</h1>
        <p className="text-muted-foreground mt-1">Here's an overview of your HR status for today.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="shadow-sm border-none bg-primary text-white">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-semibold uppercase tracking-wider">Today's Attendance</CardTitle>
            <Clock className="h-5 w-5 text-white/80" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">In: {currentAttendance.checkIn}</div>
            <p className="text-xs text-white/80 mt-1">Status: {currentAttendance.status}</p>
            <div className="mt-4 flex gap-2">
              <Link href="/dashboard/attendance">
                <Button size="sm" variant="secondary" className="bg-white/20 hover:bg-white/30 text-white border-none">Check History</Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-none bg-white">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Vacation Credits</CardTitle>
            <CalendarCheck className="h-5 w-5 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{mockLeaveCredits[0].balance} / {mockLeaveCredits[0].total}</div>
            <Progress 
              value={(mockLeaveCredits[0].balance / mockLeaveCredits[0].total) * 100} 
              className="mt-3 h-2 bg-muted"
            />
            <p className="text-xs text-muted-foreground mt-2">Days available (Accruing 1.2/month)</p>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-none bg-white">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Pending Leaves</CardTitle>
            <FileText className="h-5 w-5 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">1 Active Request</div>
            <p className="text-xs text-muted-foreground mt-2">Submitted on May 15, 2024</p>
            <div className="mt-4">
              <Link href="/dashboard/leaves">
                <Button size="sm" variant="outline" className="text-xs">View Details <ChevronRight className="h-3 w-3 ml-1" /></Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="font-headline text-lg">Quick Actions</CardTitle>
              <CardDescription>Common tasks you might need to do</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="grid gap-4">
            <Link href="/dashboard/leaves" className="w-full">
              <Button className="w-full justify-between bg-primary/5 hover:bg-primary/10 text-primary border-none shadow-none font-medium h-12">
                Apply for Leave <ArrowUpRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/dashboard/attendance" className="w-full">
              <Button className="w-full justify-between bg-secondary/30 hover:bg-secondary/50 text-secondary-foreground border-none shadow-none font-medium h-12">
                File DTR Adjustment <ArrowUpRight className="h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="font-headline text-lg">Upcoming Schedule</CardTitle>
            <CardDescription>Marked holidays and planned leaves</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-3 rounded-lg bg-background border">
                <div className="bg-primary/10 p-2 rounded-md text-primary font-bold text-center min-w-[3rem]">
                  <div className="text-xs uppercase">Jun</div>
                  <div className="text-lg">12</div>
                </div>
                <div>
                  <div className="font-semibold">Independence Day</div>
                  <div className="text-xs text-muted-foreground uppercase">Regular Holiday</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function HRDashboard() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div>
        <h1 className="text-3xl font-bold text-primary font-headline">HR Management Overview</h1>
        <p className="text-muted-foreground mt-1">Real-time pulse of your LGU personnel and operations.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="shadow-sm border-none bg-white">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Total Personnel</CardTitle>
            <Users className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{hrStats.totalEmployees}</div>
            <p className="text-xs text-muted-foreground mt-1">Across all departments</p>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-none bg-white">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Active Today</CardTitle>
            <UserCheck className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{hrStats.activeNow}</div>
            <p className="text-xs text-green-600 font-medium mt-1">83% Attendance Rate</p>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-none bg-white">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Pending Leaves</CardTitle>
            <FileText className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{hrStats.pendingLeaves}</div>
            <p className="text-xs text-muted-foreground mt-1">Needs immediate review</p>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-none bg-white">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Late Arrivals</CardTitle>
            <AlertCircle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{hrStats.lateToday}</div>
            <p className="text-xs text-muted-foreground mt-1">Reported this morning</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-2 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="font-headline text-lg">Action Required</CardTitle>
              <CardDescription>Highest priority items for HR administrators</CardDescription>
            </div>
            <Link href="/dashboard/approvals">
              <Button variant="ghost" size="sm" className="text-primary hover:text-primary hover:bg-primary/5">View All Approvals</Button>
            </Link>
          </CardHeader>
          <CardContent className="space-y-4">
            {pendingApprovals.map((approval) => (
              <div key={approval.id} className="flex items-center justify-between p-4 border rounded-xl hover:bg-muted/30 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
                    {approval.employeeName.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold">{approval.employeeName}</div>
                    <div className="text-xs text-muted-foreground uppercase">{approval.type} • {approval.startDate}</div>
                  </div>
                </div>
                <Link href="/dashboard/approvals">
                  <Button size="sm" className="bg-primary text-white">Review</Button>
                </Link>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="font-headline text-lg">System Status</CardTitle>
            <CardDescription>HR platform health</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
             <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Biometric Sync</span>
                  <span className="text-green-600 font-bold">Stable</span>
                </div>
                <Progress value={100} className="h-1.5 bg-muted" />
             </div>
             <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Payroll Processing</span>
                  <span className="text-primary font-bold">Ready</span>
                </div>
                <Progress value={75} className="h-1.5 bg-muted" />
             </div>
             <div className="pt-4">
               <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary/5">
                 Generate Monthly Report
               </Button>
             </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
