import { useAuth } from "@/hooks/useAuth";
import { LogOut, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import NotificationPanel from "./NotificationPanel";
import { useTheme } from "next-themes";
import logo from "@/assets/faunabehav-logo.png";
import { cn } from "@/lib/utils";

export default function TopNavBar() {
  const { profile, signOut } = useAuth();
  const { theme, setTheme } = useTheme();

  const today = new Date();
  const dateStr = today.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <header className="h-16 bg-card border-b border-border px-6 flex items-center justify-between sticky top-0 z-30">
      {/* Left: Greeting */}
      <div className="flex items-center gap-3">
        {/* Mobile logo */}
        <div className="flex lg:hidden items-center gap-2 mr-3">
          <img src={logo} alt="FaunaBehav" className="h-8 w-8 rounded-lg object-contain" />
        </div>
        <div>
          <h1 className="text-base font-bold text-foreground">
            Hello, {profile?.full_name || "Farmer"} 👋
          </h1>
          <p className="text-xs text-muted-foreground">
            {dateStr} · ☀️ 28°C, Clear skies
          </p>
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-2">
        {/* Dark mode toggle */}
        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="p-2 rounded-lg hover:bg-accent transition-colors text-muted-foreground hover:text-foreground"
          aria-label="Toggle dark mode"
        >
          {theme === "dark" ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
        </button>

        {/* Notifications */}
        <NotificationPanel />

        {/* Profile */}
        <div className="flex items-center gap-2 ml-1">
          <Badge className="bg-emerald-600 text-white hover:bg-emerald-700 text-[10px]">Farmer</Badge>
          <div className="h-8 w-8 rounded-full gradient-hero flex items-center justify-center text-primary-foreground text-xs font-bold">
            {(profile?.full_name || "F").charAt(0).toUpperCase()}
          </div>
          <Button variant="ghost" size="sm" onClick={signOut} className="gap-1 text-muted-foreground hover:text-foreground text-xs">
            <LogOut className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Sign Out</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
