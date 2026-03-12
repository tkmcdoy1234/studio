import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { CalendarCheck, Clock, FileText, ChevronRight, ArrowUpRight, Users, UserCheck, AlertCircle, Landmark, TrendingUp, ShieldAlert } from 'lucide-react';
import { mockLeaveCredits, mockAttendance, currentUser, hrStats, pendingApprovals } from '@/lib/mock-data';
import Link from 'next/link';

export default function DashboardPage() {
  const isHR = currentUser.role === 'HR' || currentUser.role === 'Supervisor';
  const isMayor = currentUser.role === 'Mayor';

  if (isMayor) {
    return <MayorDashboard />;
  }

  if (isHR) {
    return <HRDashboard />;
  }

  return <EmployeeDashboard />;
}

function MayorDashboard() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-primary font-headline">Good Morning, Mayor Rodriguez</h1>
          <p className="text-muted-foreground mt-1">Strategic overview of City Government personnel and operations.</p>
        </div>
        <div className="bg-primary/10 border border-primary/20 p-4 rounded-xl flex items-center gap-3">
          <Landmark className="h-8 w-8 text-primary" />
          <div>
            <div className="text-xs font-bold text-primary uppercase">Current Period</div>
            <div className="font-bold">FY 2024 - Q2</div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="shadow-md border-none bg-white">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Workforce Size</CardTitle>
            <Users className="h-5 w-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{hrStats.totalEmployees}</div>
            <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
              <TrendingUp className="h-3 w-3 text-green-500" /> +2.4% from last month
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-md border-none bg-white">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Service Continuity</CardTitle>
            <UserCheck className="h-5 w-5 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">88.5%</div>
            <p className="text-xs text-muted-foreground mt-1">Current operational capacity</p>
          </CardContent>
        </Card>

        <Card className="shadow-md border-none bg-white">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Exec Approvals</CardTitle>
            <ShieldAlert className="h-5 w-5 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">4</div>
            <p className="text-xs text-muted-foreground mt-1">High-priority requests</p>
          </CardContent>
        </Card>

        <Card className="shadow-md border-none bg-white text-primary">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-xs font-bold uppercase tracking-wider">Payroll Status</CardTitle>
            <CalendarCheck className="h-5 w-5" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">Active</div>
            <p className="text-xs font-medium mt-1">Disbursement: 15th & 30th</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-2 shadow-md">
          <CardHeader className="flex flex-row items-center justify-between border-b mb-4">
            <div>
              <CardTitle className="font-headline text-xl text-primary">High-Priority Personnel Actions</CardTitle>
              <CardDescription>Items requiring the Approving Officer's final signature</CardDescription>
            </div>
            <Link href="/dashboard/approvals">
              <Button size="sm" className="bg-primary hover:bg-primary/90">View Signature Queue</Button>
            </Link>
          </CardHeader>
          <CardContent className="space-y-4">
            {pendingApprovals.map((approval) => (
              <div key={approval.id} className="flex items-center justify-between p-4 border rounded-xl hover:bg-primary/5 transition-colors border-l-4 border-l-primary">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-primary text-white flex items-center justify-center font-bold text-lg shadow-sm">
                    {approval.employeeName.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-lg">{approval.employeeName}</div>
                    <div className="text-sm text-muted-foreground font-medium uppercase tracking-tight">{approval.type} • {approval.startDate} to {approval.endDate}</div>
                  </div>
                </div>
                <div className="flex gap-2">
                   <Link href="/dashboard/approvals">
                    <Button variant="outline" size="sm" className="border-primary text-primary">Review Details</Button>
                   </Link>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="shadow-md">
          <CardHeader>
            <CardTitle className="font-headline text-lg text-primary">Department Pulse</CardTitle>
            <CardDescription>Weekly attendance trends</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
             <div className="space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <span className="font-semibold">City Health Office</span>
                  <span className="text-green-600 font-bold">96%</span>
                </div>
                <Progress value={96} className="h-2 bg-muted" />
             </div>
             <div className="space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <span className="font-semibold">Engineering Dept.</span>
                  <span className="text-primary font-bold">91%</span>
                </div>
                <Progress value={91} className="h-2 bg-muted" />
             </div>
             <div className="space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <span className="font-semibold">Public Safety</span>
                  <span className="text-accent font-bold">84%</span>
                </div>
                <Progress value={84} className="h-2 bg-muted" />
             </div>
             <div className="pt-4 space-y-3">
               <Button className="w-full bg-primary hover:bg-primary/90 text-white font-bold h-11">
                 Generate Executive Report
               </Button>
               <Button variant="ghost" className="w-full text-muted-foreground text-xs uppercase font-bold tracking-widest">
                 View Historical Analytics
               </Button>
             </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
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
