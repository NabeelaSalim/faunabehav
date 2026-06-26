import { LayoutDashboard, Database, Brain, RotateCcw, MessageSquareWarning, ScrollText, Settings } from "lucide-react";
import { cn } from "@/lib/utils";
import logo from "@/assets/faunabehav-logo.png";

const navItems = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "performance", label: "Model Performance", icon: Brain },
  { id: "behaviour", label: "Behaviour Database", icon: Database },
  { id: "retraining", label: "Model Retraining", icon: RotateCcw },
  { id: "feedback", label: "Feedback Review", icon: MessageSquareWarning },
  { id: "logs", label: "System Logs", icon: ScrollText },
  { id: "settings", label: "Settings", icon: Settings },
];

interface AdminSidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  collapsed: boolean;
  onToggle: () => void;
}

export default function AdminSidebar({ activeTab, onTabChange, collapsed, onToggle }: AdminSidebarProps) {
  return (
    <aside
      className={cn(
        "fixed left-0 top-0 h-screen z-40 flex flex-col bg-foreground transition-all duration-300",
        collapsed ? "w-16" : "w-56"
      )}
    >
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-3 h-16 border-b border-background/10">
        <img src={logo} alt="FaunaBehav" className="h-8 w-8 rounded-lg flex-shrink-0 object-contain" />
        {!collapsed && (
          <div>
            <span className="text-sm font-bold text-background tracking-tight">FaunaBehav</span>
            <span className="block text-[9px] font-medium text-alert uppercase tracking-wider">Admin</span>
          </div>
        )}
      </div>

      {/* Nav items */}
      <nav className="flex-1 py-4 px-2 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onTabChange(item.id)}
            title={collapsed ? item.label : undefined}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all",
              activeTab === item.id
                ? "bg-background/15 text-alert"
                : "text-background/60 hover:text-background hover:bg-background/10"
            )}
          >
            <item.icon className="h-4 w-4 flex-shrink-0" />
            {!collapsed && <span>{item.label}</span>}
          </button>
        ))}
      </nav>

      {/* Collapse toggle */}
      <button
        onClick={onToggle}
        className="h-12 flex items-center justify-center border-t border-background/10 text-background/40 hover:text-background transition-colors"
      >
        <svg className={cn("h-4 w-4 transition-transform", collapsed && "rotate-180")} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
        </svg>
      </button>
    </aside>
  );
}
