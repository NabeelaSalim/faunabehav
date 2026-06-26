import { useAuth } from "@/hooks/useAuth";
import { LogOut, Moon, Sun, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useTheme } from "next-themes";

export default function AdminTopNav() {
  const { profile, signOut } = useAuth();
  const { theme, setTheme } = useTheme();

  return (
    <header className="h-14 bg-card border-b border-border px-6 flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center gap-2">
        <Shield className="h-4 w-4 text-alert" />
        <span className="text-sm font-semibold text-foreground">System Administration</span>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="p-2 rounded-lg hover:bg-accent transition-colors text-muted-foreground hover:text-foreground"
        >
          {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
        <Badge className="bg-blue-600 text-white hover:bg-blue-700 text-[10px]">System Admin</Badge>
        <div className="h-7 w-7 rounded-full bg-foreground flex items-center justify-center text-background text-xs font-bold">
          {(profile?.full_name || "A").charAt(0).toUpperCase()}
        </div>
        <Button variant="ghost" size="sm" onClick={signOut} className="gap-1 text-muted-foreground text-xs">
          <LogOut className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Sign Out</span>
        </Button>
      </div>
    </header>
  );
}
