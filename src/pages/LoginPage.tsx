import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Navigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import logo from "@/assets/faunabehav-logo.png";
import heroImage from "@/assets/hero-farmland.jpg";
import { Leaf, LogIn, UserPlus, Tractor, Shield } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

type LoginRole = "farmer" | "admin";

export default function LoginPage() {
  const { user, role, loading, signIn, signUp } = useAuth();
  const { toast } = useToast();
  const [isSignUp, setIsSignUp] = useState(false);
  const [selectedRole, setSelectedRole] = useState<LoginRole>("farmer");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <img src={logo} alt="FaunaBehav" className="h-12 w-12 animate-pulse" />
      </div>
    );
  }

  if (user && role) {
    return <Navigate to={role === "admin" ? "/admin" : "/farmer"} replace />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    if (isSignUp) {
      const { error } = await signUp(email, password, fullName);
      if (error) {
        toast({ title: "Sign up failed", description: error.message, variant: "destructive" });
      } else {
        toast({ title: "Welcome! 🌱", description: "Please check your email to confirm your account." });
      }
    } else {
      const { error } = await signIn(email, password, selectedRole);
      if (error) {
        toast({ title: "Login failed", description: error.message, variant: "destructive" });
      }
    }
    setSubmitting(false);
  };

  const roles = [
    {
      id: "farmer" as LoginRole,
      label: "Farmer",
      desc: "Monitor your farm & manage deterrents",
      icon: Tractor,
    },
    {
      id: "admin" as LoginRole,
      label: "System Admin",
      desc: "Manage models, users & behaviour rules",
      icon: Shield,
    },
  ];

  return (
    <div className="min-h-screen flex">
      {/* Left side - image */}
      <div className="hidden lg:flex lg:w-1/2 relative">
        <img src={heroImage} alt="Farmland" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 gradient-hero opacity-85" />
        <div className="relative z-10 flex flex-col justify-center p-12 text-primary-foreground">
          <img src={logo} alt="FaunaBehav" className="h-20 w-20 mb-6 rounded-xl" />
          <h1 className="text-4xl font-bold mb-4">Welcome to FaunaBehav</h1>
          <p className="text-lg text-primary-foreground/80 max-w-md">
            Protecting your crops while keeping wildlife safe. Simple, smart, and humane.
          </p>
        </div>
      </div>

      {/* Right side - form */}
      <div className="flex-1 flex items-center justify-center p-6 bg-background">
        <Card className="w-full max-w-md shadow-elevated border-border">
          <CardHeader className="text-center space-y-2">
            <div className="flex justify-center lg:hidden mb-4">
              <img src={logo} alt="FaunaBehav" className="h-14 w-14 rounded-xl" />
            </div>
            <CardTitle className="text-2xl font-bold text-foreground">
              {isSignUp ? "Create your account" : "Sign in to your account"}
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              {isSignUp
                ? "Join FaunaBehav to start protecting your farm"
                : "Welcome back! Choose your role and sign in"}
            </p>
          </CardHeader>
          <CardContent>
            {/* Role Selector */}
            {!isSignUp && (
              <div className="grid grid-cols-2 gap-3 mb-6">
                {roles.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setSelectedRole(r.id)}
                    className={cn(
                      "flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all text-center",
                      selectedRole === r.id
                        ? "border-primary bg-primary/5 shadow-card"
                        : "border-border hover:border-primary/40 bg-card"
                    )}
                  >
                    <div className={cn(
                      "h-12 w-12 rounded-xl flex items-center justify-center transition-colors",
                      selectedRole === r.id ? "bg-primary text-primary-foreground" : "bg-accent text-muted-foreground"
                    )}>
                      <r.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <p className={cn(
                        "text-sm font-semibold",
                        selectedRole === r.id ? "text-primary" : "text-foreground"
                      )}>
                        {r.label}
                      </p>
                      <p className="text-[10px] text-muted-foreground leading-tight mt-0.5">{r.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {isSignUp && (
                <div className="space-y-2">
                  <Label htmlFor="fullName">Your Name</Label>
                  <Input
                    id="fullName"
                    placeholder="e.g. Rajesh Kumar"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                  />
                </div>
              )}
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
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
                  placeholder="At least 6 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                />
              </div>
              <Button type="submit" className="w-full gap-2" disabled={submitting}>
                {submitting ? (
                  <Leaf className="h-4 w-4 animate-spin" />
                ) : isSignUp ? (
                  <UserPlus className="h-4 w-4" />
                ) : (
                  <LogIn className="h-4 w-4" />
                )}
                {isSignUp ? "Create Account" : `Sign In as ${selectedRole === "admin" ? "Admin" : "Farmer"}`}
              </Button>
            </form>
            <div className="mt-6 text-center">
              <button
                type="button"
                onClick={() => setIsSignUp(!isSignUp)}
                className="text-sm text-primary hover:underline"
              >
                {isSignUp
                  ? "Already have an account? Sign in"
                  : "Don't have an account? Sign up"}
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
