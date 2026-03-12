import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ShieldCheck, CalendarCheck, Clock, BrainCircuit } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-4 lg:px-6 h-16 flex items-center border-b bg-white">
        <Link className="flex items-center justify-center" href="/">
          <div className="bg-primary p-1.5 rounded-lg mr-2">
            <ShieldCheck className="h-6 w-6 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-primary font-headline">LGU Pulse HR</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="/login">
            Login
          </Link>
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="#features">
            Features
          </Link>
        </nav>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 bg-[linear-gradient(to_bottom,rgba(236,243,247,1),rgba(255,255,255,1))]">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl font-headline text-primary">
                  Modern HR Management for LGUs
                </h1>
                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                  Streamline leave requests, attendance tracking, and policy accessibility with a modern, secure, and AI-powered platform.
                </p>
              </div>
              <div className="space-x-4">
                <Link href="/login">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-8">Get Started</Button>
                </Link>
                <Link href="#features">
                  <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary/10">Learn More</Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <Card className="border-none shadow-md hover:shadow-lg transition-shadow">
                <CardContent className="pt-8 flex flex-col items-center text-center space-y-4">
                  <div className="p-3 rounded-full bg-primary/10">
                    <ShieldCheck className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold font-headline">Secure Accounts</h3>
                  <p className="text-muted-foreground">Robust authentication for all employees and HR administrators.</p>
                </CardContent>
              </Card>
              <Card className="border-none shadow-md hover:shadow-lg transition-shadow">
                <CardContent className="pt-8 flex flex-col items-center text-center space-y-4">
                  <div className="p-3 rounded-full bg-accent/10">
                    <CalendarCheck className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="text-xl font-bold font-headline">Leave Management</h3>
                  <p className="text-muted-foreground">Easily submit and track leave requests with automated credit tracking.</p>
                </CardContent>
              </Card>
              <Card className="border-none shadow-md hover:shadow-lg transition-shadow">
                <CardContent className="pt-8 flex flex-col items-center text-center space-y-4">
                  <div className="p-3 rounded-full bg-primary/10">
                    <Clock className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold font-headline">Daily Attendance</h3>
                  <p className="text-muted-foreground">Digital check-in/out and real-time attendance logging.</p>
                </CardContent>
              </Card>
              <Card className="border-none shadow-md hover:shadow-lg transition-shadow">
                <CardContent className="pt-8 flex flex-col items-center text-center space-y-4">
                  <div className="p-3 rounded-full bg-accent/10">
                    <BrainCircuit className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="text-xl font-bold font-headline">AI Policy Guide</h3>
                  <p className="text-muted-foreground">Get instant answers to HR policy questions using AI.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t bg-white">
        <p className="text-xs text-muted-foreground">© 2024 LGU Pulse HR. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link className="text-xs hover:underline underline-offset-4 text-muted-foreground" href="#">
            Terms of Service
          </Link>
          <Link className="text-xs hover:underline underline-offset-4 text-muted-foreground" href="#">
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}