import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Clock, Download, Play, StopCircle } from 'lucide-react';
import { mockAttendance } from '@/lib/mock-data';

export default function AttendancePage() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-primary font-headline">Attendance Tracker</h1>
          <p className="text-muted-foreground mt-1">Log your work hours and view your attendance history.</p>
        </div>
        <Button variant="outline" className="border-primary text-primary hover:bg-primary/5">
          <Download className="h-4 w-4 mr-2" /> Export DTR
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="shadow-md border-t-4 border-t-accent">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <Clock className="h-5 w-5 text-accent" /> Check In / Out
            </CardTitle>
            <CardDescription>Log your attendance for today, May 22, 2024.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center py-8">
            <div className="text-5xl font-bold font-headline mb-8 text-primary">08:34 AM</div>
            <div className="flex gap-4 w-full max-w-sm">
              <Button className="flex-1 h-16 bg-primary hover:bg-primary/90 text-white font-bold text-lg rounded-xl shadow-lg">
                <Play className="h-6 w-6 mr-2" /> Check In
              </Button>
              <Button variant="outline" className="flex-1 h-16 border-2 border-red-500 text-red-500 hover:bg-red-50 font-bold text-lg rounded-xl" disabled>
                <StopCircle className="h-6 w-6 mr-2" /> Check Out
              </Button>
            </div>
            <p className="mt-6 text-sm text-muted-foreground">Location: Main Office, Sector A</p>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="font-headline">Summary for May</CardTitle>
            <CardDescription>Quick glance at your attendance record this month.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="p-4 rounded-xl bg-background border">
                <div className="text-2xl font-bold text-primary">18</div>
                <div className="text-xs text-muted-foreground uppercase font-semibold">On Time</div>
              </div>
              <div className="p-4 rounded-xl bg-background border">
                <div className="text-2xl font-bold text-amber-500">2</div>
                <div className="text-xs text-muted-foreground uppercase font-semibold">Lates</div>
              </div>
              <div className="p-4 rounded-xl bg-background border">
                <div className="text-2xl font-bold text-red-500">0</div>
                <div className="text-xs text-muted-foreground uppercase font-semibold">Absents</div>
              </div>
            </div>
            <div className="mt-6 p-4 rounded-lg bg-primary/5 border border-primary/10">
              <div className="flex justify-between items-center text-sm font-medium">
                <span>Monthly Efficiency</span>
                <span className="text-primary font-bold">94%</span>
              </div>
              <div className="mt-2 h-2 w-full bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-primary" style={{ width: '94%' }}></div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle className="font-headline">Recent Logs</CardTitle>
          <CardDescription>Daily Time Record (DTR) entries for the current period.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead className="font-bold">Date</TableHead>
                  <TableHead className="font-bold">Time In</TableHead>
                  <TableHead className="font-bold">Time Out</TableHead>
                  <TableHead className="font-bold">Total Hours</TableHead>
                  <TableHead className="font-bold">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockAttendance.map((log) => (
                  <TableRow key={log.id}>
                    <TableCell className="font-medium">{log.date}</TableCell>
                    <TableCell>{log.checkIn}</TableCell>
                    <TableCell>{log.checkOut}</TableCell>
                    <TableCell>8h 10m</TableCell>
                    <TableCell>
                      <Badge 
                        variant={log.status === 'On Time' ? 'default' : 'destructive'}
                        className={log.status === 'On Time' ? 'bg-accent text-white' : ''}
                      >
                        {log.status}
                      </Badge>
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
}