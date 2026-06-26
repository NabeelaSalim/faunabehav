import { Navigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { Leaf } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useEffect, useRef } from "react";
import type { Database } from "@/integrations/supabase/types";

type AppRole = Database["public"]["Enums"]["app_role"];

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRole?: AppRole;
}

export default function ProtectedRoute({ children, allowedRole }: ProtectedRouteProps) {
  const { user, role, loading } = useAuth();
  const { toast } = useToast();
  const toasted = useRef(false);

  useEffect(() => {
    if (!loading && user && allowedRole && role && role !== allowedRole && !toasted.current) {
      toasted.current = true;
      toast({
        title: "Access Denied",
        description: `You don't have permission to access the ${allowedRole === "admin" ? "Admin" : "Farmer"} dashboard.`,
        variant: "destructive",
      });
    }
  }, [loading, user, allowedRole, role]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <Leaf className="h-8 w-8 text-primary animate-pulse mx-auto mb-3" />
          <p className="text-sm text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRole && role !== allowedRole) {
    return <Navigate to={role === "admin" ? "/admin" : "/farmer"} replace />;
  }

  return <>{children}</>;
}
