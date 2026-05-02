import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import { Home, Map, CalendarDays, MessagesSquare, User, Settings } from "lucide-react";
import { AcainLogo } from "./AcainLogo";

const navItems = [
  { to: "/dashboard", label: "Início", icon: Home },
  { to: "/trilha", label: "Trilha", icon: Map },
  { to: "/aulas", label: "Ao vivo", icon: CalendarDays },
  { to: "/comunidade", label: "Turma", icon: MessagesSquare },
  { to: "/perfil", label: "Perfil", icon: User },
];

export function AppLayout() {
  const path = useRouterState({ select: (s) => s.location.pathname });

  return (
    <div className="min-h-screen bg-background">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex fixed inset-y-0 left-0 w-64 flex-col bg-sidebar text-sidebar-foreground">
        <div className="px-6 py-6 border-b border-sidebar-border">
          <AcainLogo variant="light" />
        </div>
        <nav className="flex-1 px-3 py-6 space-y-1">
          {navItems.map((item) => {
            const active = path.startsWith(item.to);
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                  active
                    ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-yellow"
                    : "hover:bg-sidebar-accent text-sidebar-foreground/90"
                }`}
              >
                <Icon className="h-5 w-5" />
                {item.label}
              </Link>
            );
          })}
          <Link
            to="/configuracoes"
            className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
              path.startsWith("/configuracoes")
                ? "bg-sidebar-primary text-sidebar-primary-foreground"
                : "hover:bg-sidebar-accent text-sidebar-foreground/90"
            }`}
          >
            <Settings className="h-5 w-5" />
            Configurações
          </Link>
        </nav>
        <div className="p-4 m-3 rounded-2xl bg-sidebar-accent">
          <p className="text-xs text-sidebar-foreground/70">Plano</p>
          <p className="text-sm font-semibold">Trimestral</p>
          <p className="text-xs text-sidebar-foreground/60 mt-1">Renova em 12 dias</p>
        </div>
      </aside>

      {/* Mobile top bar */}
      <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between px-4 h-14 bg-background/90 backdrop-blur border-b border-border">
        <AcainLogo />
        <Link to="/configuracoes" className="p-2 rounded-lg hover:bg-muted">
          <Settings className="h-5 w-5 text-muted-foreground" />
        </Link>
      </header>

      <main className="lg:pl-64 pb-24 lg:pb-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-6 lg:py-10">
          <Outlet />
        </div>
      </main>

      {/* Mobile bottom nav */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-background/95 backdrop-blur border-t border-border">
        <div className="grid grid-cols-5 h-16">
          {navItems.map((item) => {
            const active = path.startsWith(item.to);
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium"
              >
                <Icon className={`h-5 w-5 ${active ? "text-primary" : "text-muted-foreground"}`} />
                <span className={active ? "text-primary" : "text-muted-foreground"}>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
