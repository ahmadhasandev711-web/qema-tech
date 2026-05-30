import { ReactNode, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { isAuthenticated, clearToken } from "@/lib/auth";
import { useAdminLogout, useGetDashboardStats } from "@workspace/api-client-react";
import { LayoutDashboard, Image as ImageIcon, FileText, Users, Settings, LogOut } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function AdminLayout({ children }: { children: ReactNode }) {
  const [location, setLocation] = useLocation();
  const logout = useAdminLogout();
  const { data: stats } = useGetDashboardStats({ query: { enabled: isAuthenticated() } });

  useEffect(() => {
    if (!isAuthenticated() && location !== "/admin/login") {
      setLocation("/admin/login");
    }
  }, [location, setLocation]);

  const handleLogout = () => {
    logout.mutate(undefined, {
      onSuccess: () => {
        clearToken();
        setLocation("/admin/login");
      }
    });
  };

  if (!isAuthenticated() && location !== "/admin/login") {
    return null;
  }

  const navItems = [
    { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
    { href: "/admin/portfolio", label: "Portfolio", icon: ImageIcon },
    { href: "/admin/blog", label: "Blog", icon: FileText },
    { href: "/admin/leads", label: "Leads", icon: Users, badge: stats?.newLeadsThisWeek },
    { href: "/admin/settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="min-h-[100dvh] flex bg-background text-foreground" dir="ltr">
      <aside className="w-64 bg-card border-r border-border flex flex-col hidden md:flex">
        <div className="h-20 flex items-center px-6 border-b border-border">
          <span className="text-2xl font-bold text-gradient">Qema Admin</span>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = location === item.href || (item.href !== "/admin" && location.startsWith(item.href));
            return (
              <Link 
                key={item.href} 
                href={item.href}
                className={`flex items-center justify-between px-4 py-3 rounded-md transition-colors ${active ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}
              >
                <div className="flex items-center gap-3">
                  <Icon size={20} />
                  <span className="font-medium">{item.label}</span>
                </div>
                {item.badge ? (
                  <Badge variant={active ? "secondary" : "default"} className="ml-auto">
                    {item.badge}
                  </Badge>
                ) : null}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-border">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 rounded-md w-full text-left text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors"
          >
            <LogOut size={20} />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Mobile Header */}
        <header className="md:hidden h-16 bg-card border-b border-border flex items-center justify-between px-4">
          <span className="text-xl font-bold text-gradient">Qema Admin</span>
          <button onClick={handleLogout} className="p-2 text-muted-foreground">
            <LogOut size={20} />
          </button>
        </header>

        <div className="flex-1 overflow-auto p-6 md:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}