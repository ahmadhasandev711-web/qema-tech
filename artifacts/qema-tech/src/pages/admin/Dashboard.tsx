import { useGetDashboardStats, useGetRecentLeads } from "@workspace/api-client-react";
import { Link } from "wouter";
import { format } from "date-fns";
import { 
  FolderGit2, FileText, Users, UserPlus, ArrowRight, Activity
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function Dashboard() {
  const { data: stats, isLoading: statsLoading } = useGetDashboardStats();
  const { data: recentLeads, isLoading: leadsLoading } = useGetRecentLeads();

  const statCards = [
    { title: "Total Projects", value: stats?.totalProjects || 0, icon: FolderGit2, color: "text-blue-500", bg: "bg-blue-500/10" },
    { title: "Published Posts", value: stats?.publishedBlogPosts || 0, icon: FileText, color: "text-purple-500", bg: "bg-purple-500/10" },
    { title: "New Leads (Week)", value: stats?.newLeadsThisWeek || 0, icon: UserPlus, color: "text-green-500", bg: "bg-green-500/10" },
    { title: "Total Leads", value: stats?.totalLeads || 0, icon: Users, color: "text-orange-500", bg: "bg-orange-500/10" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Dashboard Overview</h1>
        <p className="text-muted-foreground">Welcome back to Qema Tech Admin.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card, i) => {
          const Icon = card.icon;
          return (
            <div key={i} className="bg-card border border-border p-6 rounded-2xl flex items-start gap-4 shadow-sm">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${card.bg} ${card.color}`}>
                <Icon size={24} />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">{card.title}</p>
                {statsLoading ? (
                  <div className="w-16 h-8 bg-muted animate-pulse rounded"></div>
                ) : (
                  <p className="text-3xl font-bold">{card.value}</p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-card border border-border rounded-2xl overflow-hidden shadow-sm flex flex-col">
          <div className="p-6 border-b border-border flex items-center justify-between">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Activity className="text-primary" />
              Recent Leads
            </h2>
            <Link href="/admin/leads" className="text-sm text-primary hover:underline flex items-center gap-1">
              View All <ArrowRight size={14} />
            </Link>
          </div>
          
          <div className="flex-1 overflow-auto">
            {leadsLoading ? (
              <div className="p-8 flex justify-center"><div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div></div>
            ) : recentLeads?.length === 0 ? (
              <div className="p-8 text-center text-muted-foreground">No recent leads found.</div>
            ) : (
              <table className="w-full text-left">
                <thead className="bg-muted/50 border-b border-border">
                  <tr>
                    <th className="p-4 font-medium text-muted-foreground">Name</th>
                    <th className="p-4 font-medium text-muted-foreground">Service</th>
                    <th className="p-4 font-medium text-muted-foreground">Date</th>
                    <th className="p-4 font-medium text-muted-foreground">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {recentLeads?.map(lead => (
                    <tr key={lead.id} className="hover:bg-muted/30 transition-colors">
                      <td className="p-4">
                        <div className="font-medium">{lead.name}</div>
                        <div className="text-sm text-muted-foreground">{lead.phone}</div>
                      </td>
                      <td className="p-4">
                        <Badge variant="outline">{lead.service || 'General'}</Badge>
                      </td>
                      <td className="p-4 text-sm text-muted-foreground">
                        {format(new Date(lead.createdAt), 'MMM d, h:mm a')}
                      </td>
                      <td className="p-4">
                        <Badge className={
                          lead.status === 'new' ? 'bg-violet-500/20 text-violet-500 hover:bg-violet-500/30' :
                          lead.status === 'in_progress' ? 'bg-yellow-500/20 text-yellow-500 hover:bg-yellow-500/30' :
                          lead.status === 'converted' ? 'bg-green-500/20 text-green-500 hover:bg-green-500/30' :
                          'bg-gray-500/20 text-gray-400 hover:bg-gray-500/30'
                        } variant="secondary">
                          {lead.status.replace('_', ' ').toUpperCase()}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
          <h2 className="text-xl font-bold mb-6">Quick Actions</h2>
          <div className="space-y-3">
            <Link href="/admin/portfolio" className="flex items-center gap-4 p-4 rounded-xl border border-border hover:border-primary hover:bg-primary/5 transition-all group">
              <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <FolderGit2 size={20} />
              </div>
              <div className="flex-1">
                <h3 className="font-bold">Add Project</h3>
                <p className="text-xs text-muted-foreground">Upload a new portfolio item</p>
              </div>
              <ArrowRight size={16} className="text-muted-foreground group-hover:text-primary transition-colors" />
            </Link>
            
            <Link href="/admin/blog" className="flex items-center gap-4 p-4 rounded-xl border border-border hover:border-secondary hover:bg-secondary/5 transition-all group">
              <div className="w-10 h-10 bg-secondary/10 text-secondary rounded-lg flex items-center justify-center group-hover:bg-secondary group-hover:text-secondary-foreground transition-colors">
                <FileText size={20} />
              </div>
              <div className="flex-1">
                <h3 className="font-bold">Write Article</h3>
                <p className="text-xs text-muted-foreground">Publish a new blog post</p>
              </div>
              <ArrowRight size={16} className="text-muted-foreground group-hover:text-secondary transition-colors" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}