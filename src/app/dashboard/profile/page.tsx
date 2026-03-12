'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { User, Mail, Building2, Shield, Fingerprint, CalendarDays, Edit3, Phone, Heart, Lock } from 'lucide-react';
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
    email: user.email,
    personalEmail: user.personalEmail || '',
    mobile: user.mobile || '',
    emergencyContact: user.emergencyContact || '',
    emergencyPhone: user.emergencyPhone || '',
    password: '',
    confirmPassword: '',
  });

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!editFormData.email) {
      toast({
        variant: 'destructive',
        title: 'Validation Error',
        description: 'Government email is required.',
      });
      return;
    }

    if (editFormData.password && editFormData.password !== editFormData.confirmPassword) {
      toast({
        variant: 'destructive',
        title: 'Password Mismatch',
        description: 'New password and confirmation do not match.',
      });
      return;
    }

    setUser({
      ...user,
      email: editFormData.email,
      personalEmail: editFormData.personalEmail,
      mobile: editFormData.mobile,
      emergencyContact: editFormData.emergencyContact,
      emergencyPhone: editFormData.emergencyPhone,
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
                    <Edit3 className="h-4 w-4" /> Update Settings
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle className="font-headline text-xl text-primary">Account Settings</DialogTitle>
                    <DialogDescription>
                      Update your contact information and security settings. Name changes must be requested through HR.
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleSaveProfile} className="space-y-6 py-4">
                    <div className="space-y-4">
                      <h3 className="text-sm font-bold uppercase tracking-wider text-primary">Contact Details</h3>
                      <div className="grid grid-cols-1 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="edit-email">Gov Email</Label>
                          <Input 
                            id="edit-email" 
                            type="email"
                            value={editFormData.email} 
                            onChange={(e) => setEditFormData({ ...editFormData, email: e.target.value })}
                            placeholder="m.santos@lgu-city.gov.ph"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="edit-personal-email">Personal Email</Label>
                          <Input 
                            id="edit-personal-email" 
                            type="email"
                            value={editFormData.personalEmail} 
                            onChange={(e) => setEditFormData({ ...editFormData, personalEmail: e.target.value })}
                            placeholder="personal@email.com"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="edit-mobile">Mobile Number</Label>
                          <Input 
                            id="edit-mobile" 
                            value={editFormData.mobile} 
                            onChange={(e) => setEditFormData({ ...editFormData, mobile: e.target.value })}
                            placeholder="+63 9xx xxx xxxx"
                          />
                        </div>
                      </div>
                    </div>

                    <Separator />

                    <div className="space-y-4">
                      <h3 className="text-sm font-bold uppercase tracking-wider text-primary">Emergency Contact</h3>
                      <div className="grid grid-cols-1 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="edit-emergency-name">Contact Person</Label>
                          <Input 
                            id="edit-emergency-name" 
                            value={editFormData.emergencyContact} 
                            onChange={(e) => setEditFormData({ ...editFormData, emergencyContact: e.target.value })}
                            placeholder="Name and Relationship"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="edit-emergency-phone">Contact Phone</Label>
                          <Input 
                            id="edit-emergency-phone" 
                            value={editFormData.emergencyPhone} 
                            onChange={(e) => setEditFormData({ ...editFormData, emergencyPhone: e.target.value })}
                            placeholder="Emergency phone number"
                          />
                        </div>
                      </div>
                    </div>

                    <Separator />

                    <div className="space-y-4">
                      <h3 className="text-sm font-bold uppercase tracking-wider text-primary">Security</h3>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="edit-password">New Password</Label>
                          <Input 
                            id="edit-password" 
                            type="password"
                            value={editFormData.password} 
                            onChange={(e) => setEditFormData({ ...editFormData, password: e.target.value })}
                            placeholder="Leave blank to keep current"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="edit-confirm-password">Confirm Password</Label>
                          <Input 
                            id="edit-confirm-password" 
                            type="password"
                            value={editFormData.confirmPassword} 
                            onChange={(e) => setEditFormData({ ...editFormData, confirmPassword: e.target.value })}
                            placeholder="Re-type new password"
                          />
                        </div>
                      </div>
                    </div>

                    <DialogFooter>
                      <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                        Update Account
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
            <CardContent className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-1">
                <p className="text-xs font-bold text-muted-foreground uppercase">Government Email</p>
                <div className="flex items-center gap-2 font-medium">
                  <Mail className="h-4 w-4 text-primary" />
                  <span>{user.email}</span>
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-bold text-muted-foreground uppercase">Personal Email</p>
                <div className="flex items-center gap-2 font-medium text-muted-foreground">
                  <Mail className="h-4 w-4" />
                  <span>{user.personalEmail || 'Not set'}</span>
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-bold text-muted-foreground uppercase">Mobile Number</p>
                <div className="flex items-center gap-2 font-medium">
                  <Phone className="h-4 w-4 text-primary" />
                  <span>{user.mobile || 'Not set'}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg font-headline flex items-center gap-2">
                <Heart className="h-5 w-5 text-destructive" /> Emergency Contact
              </CardTitle>
            </CardHeader>
            <CardContent className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-1">
                <p className="text-xs font-bold text-muted-foreground uppercase">Contact Person</p>
                <div className="flex items-center gap-2 font-medium">
                  <User className="h-4 w-4 text-primary" />
                  <span>{user.emergencyContact || 'Not set'}</span>
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-bold text-muted-foreground uppercase">Contact Phone</p>
                <div className="flex items-center gap-2 font-medium">
                  <Phone className="h-4 w-4 text-primary" />
                  <span>{user.emergencyPhone || 'Not set'}</span>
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
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
