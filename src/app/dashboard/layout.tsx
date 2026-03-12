import { SidebarProvider, Sidebar, SidebarContent, SidebarHeader, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarGroup, SidebarGroupLabel, SidebarGroupContent, SidebarFooter, SidebarInset, SidebarTrigger } from '@/components/ui/sidebar';
import { LayoutDashboard, FileText, Calendar, CheckSquare, User, LogOut, ShieldCheck, Landmark } from 'lucide-react';
import Link from 'next/link';
import { currentUser } from '@/lib/mock-data';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const isHR = currentUser.role === 'HR' || currentUser.role === 'Supervisor';
  const isMayor = currentUser.role === 'Mayor';
  const canApprove = isHR || isMayor;

  const menuItems = [
    { icon: LayoutDashboard, label: 'Overview', href: '/dashboard' },
  ];

  if (!isMayor) {
    menuItems.push({ icon: Calendar, label: 'Attendance', href: '/dashboard/attendance' });
    menuItems.push({ icon: FileText, label: 'Leave Requests', href: '/dashboard/leaves' });
  }

  // Show Approvals to HR/Supervisor/Mayor
  if (canApprove) {
    menuItems.push({ icon: CheckSquare, label: 'Approvals', href: '/dashboard/approvals' });
  }

  const accountItems = [
    { icon: User, label: 'My Profile', href: '/dashboard/profile' },
  ];

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full bg-background overflow-hidden">
        <Sidebar className="border-r border-border">
          <SidebarHeader className="p-6 border-b">
            <div className="flex items-center gap-3">
              <div className="bg-primary p-1.5 rounded-lg">
                <ShieldCheck className="h-6 w-6 text-white" />
              </div>
              <span className="font-bold text-lg text-primary tracking-tight">LGU Pulse</span>
            </div>
          </SidebarHeader>
          <SidebarContent className="p-4">
            <SidebarGroup>
              <SidebarGroupLabel className="px-2 mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Main Navigation</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {menuItems.map((item) => (
                    <SidebarMenuItem key={item.label}>
                      <SidebarMenuButton asChild tooltip={item.label} className="hover:bg-primary/10 hover:text-primary transition-colors py-6">
                        <Link href={item.href} className="flex items-center gap-3">
                          <item.icon className="h-5 w-5" />
                          <span className="font-medium">{item.label}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <SidebarGroup className="mt-4">
              <SidebarGroupLabel className="px-2 mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Account</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {accountItems.map((item) => (
                    <SidebarMenuItem key={item.label}>
                      <SidebarMenuButton asChild tooltip={item.label} className="hover:bg-primary/10 hover:text-primary transition-colors py-6">
                        <Link href={item.href} className="flex items-center gap-3">
                          <item.icon className="h-5 w-5" />
                          <span className="font-medium">{item.label}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter className="p-4 border-t">
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton className="py-6 hover:bg-red-50 hover:text-red-600 transition-colors">
                  <Link href="/login" className="flex items-center gap-3 w-full">
                    <LogOut className="h-5 w-5" />
                    <span className="font-medium">Sign Out</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset className="flex flex-col flex-1 min-w-0 bg-background overflow-hidden">
          <header className="h-16 flex items-center justify-between px-6 border-b bg-white shrink-0">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
              <div className="flex items-center gap-2">
                {isMayor && <Landmark className="h-5 w-5 text-primary" />}
                <h2 className="text-xl font-bold font-headline text-primary">
                  {isMayor ? 'Executive Portal' : isHR ? 'Admin Console' : 'HR Portal'}
                </h2>
              </div>
            </div>
            <Link href="/dashboard/profile" className="flex items-center gap-3 hover:bg-muted/50 p-2 rounded-lg transition-colors">
              <div className="flex flex-col items-end mr-2 text-right">
                <span className="text-sm font-semibold">{currentUser.name}</span>
                <span className="text-[10px] text-muted-foreground uppercase tracking-tight font-bold">{currentUser.department}</span>
              </div>
              <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30 overflow-hidden">
                <User className="h-5 w-5 text-primary" />
              </div>
            </Link>
          </header>
          <main className="flex-1 overflow-y-auto p-6 lg:p-10">
            {children}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
