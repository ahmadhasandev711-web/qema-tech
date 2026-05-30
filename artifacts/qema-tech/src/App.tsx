import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import { PublicLayout } from "@/components/layout/PublicLayout";
import { AdminLayout } from "@/components/layout/AdminLayout";

import { Home } from "@/pages/public/Home";
import { Portfolio } from "@/pages/public/Portfolio";
import { ProjectDetail } from "@/pages/public/ProjectDetail";
import { Blog } from "@/pages/public/Blog";
import { Article } from "@/pages/public/Article";
import { Contact } from "@/pages/public/Contact";

import { AdminLogin } from "@/pages/admin/Login";
import { Dashboard } from "@/pages/admin/Dashboard";
import { PortfolioAdmin } from "@/pages/admin/Portfolio";
import { BlogAdmin } from "@/pages/admin/Blog";
import { LeadsAdmin } from "@/pages/admin/Leads";
import { SettingsAdmin } from "@/pages/admin/Settings";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      {/* Admin Routes */}
      <Route path="/admin/login">
        <AdminLogin />
      </Route>
      
      <Route path="/admin">
        <AdminLayout><Dashboard /></AdminLayout>
      </Route>
      <Route path="/admin/portfolio">
        <AdminLayout><PortfolioAdmin /></AdminLayout>
      </Route>
      <Route path="/admin/blog">
        <AdminLayout><BlogAdmin /></AdminLayout>
      </Route>
      <Route path="/admin/leads">
        <AdminLayout><LeadsAdmin /></AdminLayout>
      </Route>
      <Route path="/admin/settings">
        <AdminLayout><SettingsAdmin /></AdminLayout>
      </Route>

      {/* Public Routes */}
      <Route path="/">
        <PublicLayout><Home /></PublicLayout>
      </Route>
      <Route path="/portfolio">
        <PublicLayout><Portfolio /></PublicLayout>
      </Route>
      <Route path="/portfolio/:slug">
        <PublicLayout><ProjectDetail /></PublicLayout>
      </Route>
      <Route path="/blog">
        <PublicLayout><Blog /></PublicLayout>
      </Route>
      <Route path="/blog/:slug">
        <PublicLayout><Article /></PublicLayout>
      </Route>
      <Route path="/contact">
        <PublicLayout><Contact /></PublicLayout>
      </Route>
      
      <Route>
        <PublicLayout><NotFound /></PublicLayout>
      </Route>
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;