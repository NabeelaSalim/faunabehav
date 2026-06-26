import heroImage from "@/assets/hero-farmland.jpg";
import logo from "@/assets/faunabehav-logo.png";
import { mockFieldStatus } from "@/lib/mockData";
import { cn } from "@/lib/utils";
import { Shield, Zap, Eye, BarChart3, ArrowRight, Wifi, Camera, AlertTriangle, LogIn } from "lucide-react";
import { Link } from "react-router-dom";

const features = [
  {
    icon: Eye,
    title: "See Animals Instantly",
    desc: "Our cameras and sensors spot wildlife the moment they appear near your fields.",
  },
  {
    icon: Zap,
    title: "Scare Them Away Safely",
    desc: "Automatic sounds, lights, and sprinklers keep animals away without harming them.",
  },
  {
    icon: BarChart3,
    title: "Track & Learn",
    desc: "See patterns of when and where animals visit, so you can plan ahead.",
  },
  {
    icon: Shield,
    title: "Protect Both Sides",
    desc: "Keep your crops safe while treating wildlife humanely. Win-win.",
  },
];

const statusColor = {
  active: "bg-primary/20 text-primary",
  warning: "bg-alert/20 text-alert",
  offline: "bg-destructive/20 text-destructive",
};

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <nav className="absolute top-0 left-0 right-0 z-20 px-6 py-4">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src={logo} alt="FaunaBehav" className="h-9 w-9" />
            <span className="text-lg font-bold text-primary-foreground">FaunaBehav</span>
          </div>
          <Link
            to="/login"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary-foreground/20 text-primary-foreground text-sm font-medium hover:bg-primary-foreground/30 transition backdrop-blur-sm"
          >
            <LogIn className="h-4 w-4" />
            Sign In
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative h-[80vh] min-h-[500px] flex items-center overflow-hidden">
        <img
          src={heroImage}
          alt="Smart farmland with IoT sensors"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-transparent" />
        <div className="relative z-10 container mx-auto px-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-alert/20 text-alert text-xs font-semibold mb-6">
              <Wifi className="h-3 w-3" />
              Smart Farm Protection
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-primary-foreground leading-tight mb-4">
              Protect Your Crops.
              <br />
              Keep Wildlife Safe.
            </h1>
            <p className="text-lg text-primary-foreground/80 mb-8 max-w-lg">
              FaunaBehav stands guard so you don't have to. Detecting animals, reading their every move, and protecting your crops before damage is done.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/login"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-alert text-alert-foreground font-semibold text-sm hover:brightness-110 transition shadow-elevated"
              >
                Get Started
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* System Status Ticker */}
      <section className="bg-primary text-primary-foreground py-3 overflow-hidden">
        <div className="flex animate-ticker whitespace-nowrap">
          {[...mockFieldStatus, ...mockFieldStatus].map((f, i) => (
            <div key={i} className="inline-flex items-center gap-3 mx-8 text-sm">
              <span className={cn("h-2 w-2 rounded-full", f.status === "active" ? "bg-green-400" : f.status === "warning" ? "bg-alert" : "bg-destructive")} />
              <span className="font-medium">{f.field}</span>
              <span className="text-primary-foreground/60">
                {f.cameras} <Camera className="inline h-3 w-3" /> · {f.alerts} <AlertTriangle className="inline h-3 w-3" />
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-3">
              How It Works
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Our system watches your farm 24/7 and responds in less than a second when animals get close.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <div
                key={f.title}
                className="group p-6 rounded-xl bg-card border border-border shadow-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-1"
              >
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition">
                  <f.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Field Status Grid */}
      <section className="py-16 bg-accent/50">
        <div className="container mx-auto px-6">
          <h2 className="text-2xl font-bold text-foreground mb-8">Active Fields</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {mockFieldStatus.map((f) => (
              <div key={f.field} className="p-5 rounded-xl bg-card border border-border shadow-card">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-semibold text-foreground">{f.field}</span>
                  <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full uppercase", statusColor[f.status])}>
                    {f.status}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Camera className="h-3 w-3" /> {f.cameras}</span>
                  <span className="flex items-center gap-1"><AlertTriangle className="h-3 w-3" /> {f.alerts} alerts</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-primary text-primary-foreground/60 text-center text-sm">
        <p>© 2026 FaunaBehav — Smart Farm Protection That Cares About Wildlife</p>
      </footer>
    </div>
  );
}
