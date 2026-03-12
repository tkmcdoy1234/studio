'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { User, Mail, Building2, Shield, Fingerprint, CalendarDays, Edit3 } from 'lucide-react';
import { currentUser as initialUser } from '@/lib/mock-data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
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
import { useToast } from '@/hooks/use-toast';

export default function ProfilePage() {
  const { toast } = useToast();
  const [user, setUser] = useState(initialUser);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editFormData, setEditFormData] = useState({
    name: user.name,
    email: user.email,
  });

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!editFormData.name || !editFormData.email) {
      toast({
        variant: 'destructive',
        title: 'Validation Error',
        description: 'Name and email are required.',
      });
      return;
    }

    setUser({
      ...user,
      name: editFormData.name,
      email: editFormData.email,
    });
    
    setIsEditDialogOpen(false);
    
    toast({
      title: 'Profile Updated',
      description: 'Your account information has been successfully saved.',
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div>
        <h1 className="text-3xl font-bold text-primary font-headline">My Account</h1>
        <p className="text-muted-foreground mt-1">Manage your personal information and account settings.</p>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {/* Profile Summary Card */}
        <Card className="md:col-span-1 shadow-sm h-fit">
          <CardContent className="pt-8 flex flex-col items-center text-center">
            <Avatar className="h-32 w-32 border-4 border-primary/10 shadow-lg">
              <AvatarImage src={user.avatar} />
              <AvatarFallback className="text-2xl">{user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <h2 className="mt-4 text-xl font-bold text-primary font-headline">{user.name}</h2>
            <p className="text-sm text-muted-foreground uppercase tracking-wider font-semibold">{user.role}</p>
            <Badge className="mt-2 bg-accent/20 text-accent border-accent/20 hover:bg-accent/30">Active Personnel</Badge>
            
            <Separator className="my-6" />
            
            <div className="w-full space-y-4">
              <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
                <DialogTrigger asChild>
                  <Button variant="outline" className="w-full justify-start gap-3 border-muted-foreground/20">
                    <Edit3 className="h-4 w-4" /> Edit Profile
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                  <DialogHeader>
                    <DialogTitle className="font-headline text-xl text-primary">Edit Profile</DialogTitle>
                    <DialogDescription>
                      Make changes to your profile information here. Click save when you're done.
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleSaveProfile} className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Label htmlFor="edit-name">Display Name</Label>
                      <Input 
                        id="edit-name" 
                        value={editFormData.name} 
                        onChange={(e) => setEditFormData({ ...editFormData, name: e.target.value })}
                        placeholder="Your full name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="edit-email">Government Email</Label>
                      <Input 
                        id="edit-email" 
                        type="email"
                        value={editFormData.email} 
                        onChange={(e) => setEditFormData({ ...editFormData, email: e.target.value })}
                        placeholder="m.santos@lgu-city.gov.ph"
                      />
                    </div>
                    <DialogFooter>
                      <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                        Save Changes
                      </Button>
                    </DialogFooter>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
          </CardContent>
        </Card>

        {/* Detailed Info Cards */}
        <div className="md:col-span-2 space-y-6">
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg font-headline flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" /> Employment Details
              </CardTitle>
            </CardHeader>
            <CardContent className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-1">
                <p className="text-xs font-bold text-muted-foreground uppercase">Employee ID</p>
                <div className="flex items-center gap-2 font-medium">
                  <Badge variant="secondary" className="font-mono text-sm">{user.id}</Badge>
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-bold text-muted-foreground uppercase">Department</p>
                <div className="flex items-center gap-2 font-medium">
                  <Building2 className="h-4 w-4 text-primary" />
                  <span>{user.department}</span>
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-bold text-muted-foreground uppercase">Hire Date</p>
                <div className="flex items-center gap-2 font-medium">
                  <CalendarDays className="h-4 w-4 text-primary" />
                  <span>January 15, 2022</span>
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-bold text-muted-foreground uppercase">Work Arrangement</p>
                <div className="flex items-center gap-2 font-medium">
                  <span>Full-Time Regular</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg font-headline flex items-center gap-2">
                <Mail className="h-5 w-5 text-primary" /> Contact Information
              </CardTitle>
            </CardHeader>
            <CardContent className="grid gap-6">
              <div className="space-y-1">
                <p className="text-xs font-bold text-muted-foreground uppercase">Government Email</p>
                <div className="flex items-center gap-2 font-medium">
                  <Mail className="h-4 w-4 text-primary" />
                  <span>{user.email}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm border-l-4 border-l-accent">
            <CardHeader>
              <CardTitle className="text-lg font-headline flex items-center gap-2">
                <Fingerprint className="h-5 w-5 text-accent" /> Biometric Integration
              </CardTitle>
              <CardDescription>Status of your biometric device connectivity.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                <div className="space-y-1">
                  <p className="text-sm font-semibold">Device Terminal: HQ-SECTOR-04</p>
                  <p className="text-xs text-muted-foreground">Last synchronized: 10 minutes ago</p>
                </div>
                <Badge className="bg-green-500 hover:bg-green-600">Connected</Badge>
              </div>
              <p className="mt-4 text-xs text-muted-foreground italic">
                Logs from your biometrics device are automatically synced with your Attendance Tracker.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}