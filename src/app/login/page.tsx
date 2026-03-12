import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ShieldCheck } from 'lucide-react';

export default function LoginPage() {
  return (
    <div className="flex h-screen items-center justify-center bg-background px-4">
      <Card className="w-full max-w-md shadow-xl border-t-4 border-t-primary">
        <CardHeader className="space-y-1 text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-primary p-2.5 rounded-xl">
              <ShieldCheck className="h-8 w-8 text-white" />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold font-headline text-primary">LGU Pulse HR</CardTitle>
          <CardDescription>
            Secure access for Local Government Unit personnel
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="employee-id">Employee ID / Email</Label>
            <Input id="employee-id" placeholder="EMP-2024-XXXX" required />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password">Password</Label>
              <Link
                href="#"
                className="text-xs text-primary hover:underline underline-offset-4"
              >
                Forgot password?
              </Link>
            </div>
            <Input id="password" type="password" required />
          </div>
          <Link href="/dashboard" className="block w-full">
            <Button className="w-full bg-primary hover:bg-primary/90 text-white font-medium h-11">
              Sign In
            </Button>
          </Link>
        </CardContent>
        <CardFooter className="flex flex-col space-y-4 border-t pt-6 text-center text-sm">
          <p className="text-muted-foreground">
            Contact your department HR supervisor if you're having trouble logging in.
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}