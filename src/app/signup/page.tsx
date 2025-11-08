'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { UtensilsCrossed } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from '@/hooks/use-auth';
import { doc, setDoc } from "firebase/firestore";
import { useFirestore } from "@/firebase";

export default function SignupPage() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();
  const { toast } = useToast();
  const { signUp, loading } = useAuth();
  const firestore = useFirestore();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firestore) return;
    
    try {
      const userCredential = await signUp(email, password);
      const user = userCredential.user;

      const customerData = {
        id: user.uid,
        firstName,
        lastName,
        email: user.email,
        registrationDate: new Date().toISOString(),
      };
      
      const userDocRef = doc(firestore, "customers", user.uid);
      await setDoc(userDocRef, customerData);

      toast({
        title: "Account Created",
        description: "You have successfully signed up!",
      });
      router.push("/");
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Signup Failed",
        description: error.message || "Could not create your account. Please try again.",
      });
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-8">
      <div className="absolute inset-0 bg-repeat bg-center opacity-5" style={{backgroundImage: "url('/spices.svg')"}}></div>
      <Card className="w-full max-w-md shadow-2xl z-10 border-2">
        <CardHeader className="text-center">
          <div className="mx-auto bg-primary rounded-full p-3 w-fit -mt-16 mb-4 border-4 border-card">
            <UtensilsCrossed className="w-10 h-10 text-primary-foreground" />
          </div>
          <CardTitle className="font-headline text-4xl">Create an Account</CardTitle>
          <CardDescription className="font-body text-base text-muted-foreground pt-2">
            Join us to start your seamless dining experience.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6 pt-2">
          <form onSubmit={handleSignup} className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name</Label>
                <Input
                  id="firstName"
                  placeholder="John"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input
                  id="lastName"
                  placeholder="Doe"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
              />
            </div>
            <Button type="submit" size="lg" className="w-full text-lg font-bold mt-4" disabled={loading}>
              {loading ? 'Creating Account...' : 'Sign Up'}
            </Button>
          </form>
          <div className="mt-4 text-center text-sm">
            Already have an account?{" "}
            <Link href="/login" className="underline">
              Sign in
            </Link>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
