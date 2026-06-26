import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { Session, User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";

type AppRole = Database["public"]["Enums"]["app_role"];

interface AuthContextType {
  session: Session | null;
  user: User | null;
  role: AppRole | null;
  allRoles: AppRole[];
  profile: { full_name: string | null; zone: string | null } | null;
  loading: boolean;
  signIn: (email: string, password: string, preferredRole?: AppRole) => Promise<{ error: Error | null }>;
  signUp: (email: string, password: string, fullName: string) => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
  switchRole: (role: AppRole) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<AppRole | null>(null);
  const [allRoles, setAllRoles] = useState<AppRole[]>([]);
  const [profile, setProfile] = useState<{ full_name: string | null; zone: string | null } | null>(null);
  const [loading, setLoading] = useState(true);
  const [preferredRole, setPreferredRole] = useState<AppRole | null>(null);

  const fetchUserData = async (userId: string) => {
    const [rolesRes, profileRes] = await Promise.all([
      supabase.from("user_roles").select("role").eq("user_id", userId),
      supabase.from("profiles").select("full_name, zone").eq("user_id", userId).single(),
    ]);

    const roles = (rolesRes.data || []).map(r => r.role);
    setAllRoles(roles);

    // Use preferred role if available and valid, otherwise pick best role
    const stored = preferredRole || (sessionStorage.getItem("faunabehav_role") as AppRole | null);
    if (stored && roles.includes(stored)) {
      setRole(stored);
    } else if (roles.includes("admin")) {
      setRole("admin");
    } else if (roles.length > 0) {
      setRole(roles[0]);
    }

    if (profileRes.data) setProfile(profileRes.data);
  };

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (_event, session) => {
        setSession(session);
        setUser(session?.user ?? null);
        if (session?.user) {
          setTimeout(() => fetchUserData(session.user.id), 0);
        } else {
          setRole(null);
          setAllRoles([]);
          setProfile(null);
        }
        setLoading(false);
      }
    );

    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      if (session?.user) {
        fetchUserData(session.user.id);
      }
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signIn = async (email: string, password: string, pRole?: AppRole) => {
    if (pRole) {
      setPreferredRole(pRole);
      sessionStorage.setItem("faunabehav_role", pRole);
    }
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    return { error: error as Error | null };
  };

  const signUp = async (email: string, password: string, fullName: string) => {
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName },
        emailRedirectTo: window.location.origin,
      },
    });
    return { error: error as Error | null };
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    setRole(null);
    setAllRoles([]);
    setProfile(null);
    setPreferredRole(null);
    sessionStorage.removeItem("faunabehav_role");
  };

  const switchRole = (newRole: AppRole) => {
    if (allRoles.includes(newRole)) {
      setRole(newRole);
      sessionStorage.setItem("faunabehav_role", newRole);
    }
  };

  return (
    <AuthContext.Provider value={{ session, user, role, allRoles, profile, loading, signIn, signUp, signOut, switchRole }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
