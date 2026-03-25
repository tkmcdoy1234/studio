'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Clock, Download, Fingerprint, ShieldCheck, Loader2 } from 'lucide-react';
import { mockAttendance } from '@/lib/mock-data';
import { useToast } from '@/hooks/use-toast';

export default function AttendancePage() {
  const { toast } = useToast();
  const [isExporting, setIsExporting] = useState(false);

  const handleExportDTR = () => {
    setIsExporting(true);
    
    // Simulate a secure export process with a real file download trigger
    setTimeout(() => {
      try {
        // Generate CSV content from mock data
        const headers = ["Date", "Time In", "Time Out", "Status", "Total Hours"].join(",");
        const rows = mockAttendance.map(log => 
          `"${log.date}","${log.checkIn}","${log.checkOut}","${log.status}","8h 10m"`
        ).join("\n");
        const csvContent = headers + "\n" + rows;
        
        // Create a blob and trigger download
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.setAttribute("href", url);
        link.setAttribute("download", `DTR_Export_Maria_Santos_${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        setIsExporting(false);
        toast({
          title: "DTR Export Successful",
          description: "Your official Daily Time Record has been generated and downloaded as a CSV file.",
        });
      } catch (error) {
        console.error("Export failed:", error);
        setIsExporting(false);
        toast({
          variant: "destructive",
          title: "Export Failed",
          description: "There was an error generating your DTR. Please try again.",
        });
      }
    }, 1500);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-primary font-headline">Attendance Tracker</h1>
          <p className="text-muted-foreground mt-1">Logs are automatically captured via Biometric and Face ID terminals.</p>
        </div>
        <Button 
          variant="outline" 
          className="border-primary text-primary hover:bg-primary/5 min-w-[140px]"
          onClick={handleExportDTR}
          disabled={isExporting}
        >
          {isExporting ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              Processing...
            </>
          ) : (
            <>
              <Download className="h-4 w-4 mr-2" />
              Export DTR
            </>
          )}
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="shadow-md border-t-4 border-t-accent">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <Clock className="h-5 w-5 text-accent" /> Daily Status
            </CardTitle>
            <CardDescription>Current log for today, May 22, 2024.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center py-8">
            <div className="text-5xl font-bold font-headline mb-4 text-primary">08:34 AM</div>
            <Badge className="bg-green-500 hover:bg-green-600 mb-8 px-4 py-1 text-sm">
              <ShieldCheck className="h-4 w-4 mr-2" /> Biometric Verified
            </Badge>
            
            <div className="w-full p-4 rounded-xl bg-muted/30 border border-dashed flex items-center justify-center gap-3 text-muted-foreground">
              <Fingerprint className="h-5 w-5" />
              <span className="text-sm font-medium">Terminal Sync Active: HQ-SECTOR-04</span>
            </div>
            <p className="mt-6 text-xs text-muted-foreground italic">Manual logging is disabled as per LGU security policy.</p>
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
          <CardDescription>Daily Time Record (DTR) entries captured from Biometric Terminals.</CardDescription>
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
