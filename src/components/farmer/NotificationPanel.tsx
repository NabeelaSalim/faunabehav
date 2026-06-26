import { useState } from "react";
import { Bell, AlertTriangle, CheckCircle, Info, X, CheckCheck } from "lucide-react";
import { cn } from "../../lib/utils";

const initialNotifications = [
  { id: 1, type: "alert" as const, title: "Wild Boar — Approaching!", message: "Zone A — 94% confidence. Ultrasonic activated.", time: "2 min ago", read: false },
  { id: 2, type: "success" as const, title: "Deer Deterred Successfully", message: "Zone C — LED Strobe scared away deer (Grazing).", time: "8 min ago", read: false },
  { id: 3, type: "alert" as const, title: "Monkey Foraging in Orchard", message: "Zone B — Sprinkler activated. 91% confidence.", time: "15 min ago", read: false },
  { id: 4, type: "info" as const, title: "Camera CAM-005 Offline", message: "Zone C camera lost connection. Check power supply.", time: "1 hr ago", read: true },
  { id: 5, type: "success" as const, title: "Elephant Migration Alert", message: "Expected elephant activity in Zone A this week.", time: "3 hr ago", read: true },
];

export default function NotificationPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState(initialNotifications);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const typeStyles = {
    alert: "border-l-4 border-l-destructive bg-destructive/5",
    success: "border-l-4 border-l-success bg-success/5",
    info: "border-l-4 border-l-muted-foreground bg-accent/50",
  };

  const typeIcons = {
    alert: <AlertTriangle className="h-4 w-4 text-destructive flex-shrink-0" />,
    success: <CheckCircle className="h-4 w-4 text-success flex-shrink-0" />,
    info: <Info className="h-4 w-4 text-muted-foreground flex-shrink-0" />,
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-lg hover:bg-accent transition-colors text-muted-foreground hover:text-foreground"
      >
        <Bell className="h-4.5 w-4.5" />
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 h-4.5 w-4.5 rounded-full bg-destructive text-destructive-foreground text-[9px] font-bold flex items-center justify-center">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 top-12 z-50 w-80 md:w-96 bg-card border border-border rounded-xl shadow-elevated overflow-hidden animate-scale-up">
            <div className="flex items-center justify-between p-4 border-b border-border">
              <div className="flex items-center gap-2">
                <Bell className="h-4 w-4 text-primary" />
                <span className="font-semibold text-foreground text-sm">Notifications</span>
                {unreadCount > 0 && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-destructive/10 text-destructive">
                    {unreadCount} new
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1">
                {unreadCount > 0 && (
                  <button onClick={markAllRead} className="p-1.5 rounded-lg hover:bg-accent text-muted-foreground text-xs flex items-center gap-1">
                    <CheckCheck className="h-3.5 w-3.5" /> Mark all read
                  </button>
                )}
                <button onClick={() => setIsOpen(false)} className="p-1.5 rounded-lg hover:bg-accent text-muted-foreground">
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="max-h-96 overflow-y-auto">
              {notifications.map((n) => (
                <div
                  key={n.id}
                  className={cn(
                    "p-3 border-b border-border/50 cursor-pointer hover:bg-accent/30 transition-colors",
                    typeStyles[n.type],
                    !n.read && "bg-accent/20"
                  )}
                  onClick={() =>
                    setNotifications((prev) =>
                      prev.map((item) => (item.id === n.id ? { ...item, read: true } : item))
                    )
                  }
                >
                  <div className="flex items-start gap-3">
                    {typeIcons[n.type]}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium text-foreground truncate">{n.title}</p>
                        {!n.read && <span className="h-2 w-2 rounded-full bg-primary flex-shrink-0" />}
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">{n.message}</p>
                      <p className="text-[10px] text-muted-foreground mt-1">{n.time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
