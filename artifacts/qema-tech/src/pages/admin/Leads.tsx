import { useState } from "react";
import { useListLeads, useUpdateLead, useDeleteLead, getListLeadsQueryKey } from "@workspace/api-client-react";
import { format } from "date-fns";
import { useQueryClient } from "@tanstack/react-query";
import { Trash2, MessageCircle, Mail, Phone, Calendar, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Lead } from "@workspace/api-client-react/src/generated/api.schemas";

export function LeadsAdmin() {
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  
  const { data: leadsData, isLoading } = useListLeads({ limit: 100 });
  const updateMut = useUpdateLead();
  const deleteMut = useDeleteLead();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const handleStatusChange = (id: number, status: string) => {
    updateMut.mutate({ id, data: { status } }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListLeadsQueryKey() });
        toast({ title: "Status updated" });
        if (selectedLead && selectedLead.id === id) {
          setSelectedLead({ ...selectedLead, status });
        }
      }
    });
  };

  const handleDelete = (id: number) => {
    if (confirm("Delete this lead permanently?")) {
      deleteMut.mutate({ id }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListLeadsQueryKey() });
          toast({ title: "Lead deleted" });
          setSelectedLead(null);
        }
      });
    }
  };

  const getStatusBadge = (status: string) => {
    const map: Record<string, { label: string, classes: string }> = {
      new: { label: "NEW", classes: "bg-violet-500/20 text-violet-500" },
      in_progress: { label: "IN PROGRESS", classes: "bg-yellow-500/20 text-yellow-500" },
      converted: { label: "CONVERTED", classes: "bg-green-500/20 text-green-500" },
      closed: { label: "CLOSED", classes: "bg-gray-500/20 text-gray-400" },
    };
    const s = map[status] || map.new;
    return <Badge className={`${s.classes} hover:${s.classes}`} variant="secondary">{s.label}</Badge>;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Leads Management</h1>
      </div>

      <div className="bg-card border border-border rounded-xl overflow-hidden shadow-sm">
        {isLoading ? (
          <div className="p-8 text-center">Loading...</div>
        ) : (
          <table className="w-full text-left">
            <thead className="bg-muted/50 border-b border-border">
              <tr>
                <th className="p-4 font-medium text-muted-foreground">Name</th>
                <th className="p-4 font-medium text-muted-foreground">Contact</th>
                <th className="p-4 font-medium text-muted-foreground">Service</th>
                <th className="p-4 font-medium text-muted-foreground">Date</th>
                <th className="p-4 font-medium text-muted-foreground">Status</th>
                <th className="p-4 font-medium text-muted-foreground text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {leadsData?.leads.map(lead => (
                <tr key={lead.id} className="hover:bg-muted/30 cursor-pointer" onClick={() => setSelectedLead(lead)}>
                  <td className="p-4 font-bold">{lead.name}</td>
                  <td className="p-4 text-sm">
                    <div>{lead.phone}</div>
                    <div className="text-muted-foreground">{lead.email}</div>
                  </td>
                  <td className="p-4"><Badge variant="outline">{lead.service || "General"}</Badge></td>
                  <td className="p-4 text-sm text-muted-foreground">{format(new Date(lead.createdAt), 'MMM d, yyyy')}</td>
                  <td className="p-4" onClick={(e) => e.stopPropagation()}>
                    <Select value={lead.status} onValueChange={(v) => handleStatusChange(lead.id, v)}>
                      <SelectTrigger className="w-36 h-8 bg-transparent border-0 focus:ring-0 p-0 shadow-none">
                        {getStatusBadge(lead.status)}
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="new">New</SelectItem>
                        <SelectItem value="in_progress">In Progress</SelectItem>
                        <SelectItem value="converted">Converted</SelectItem>
                        <SelectItem value="closed">Closed</SelectItem>
                      </SelectContent>
                    </Select>
                  </td>
                  <td className="p-4 text-right" onClick={(e) => e.stopPropagation()}>
                    <a 
                      href={`https://wa.me/${lead.phone.replace(/[^0-9]/g, '')}?text=Hello ${lead.name}`}
                      target="_blank" rel="noreferrer"
                      className="inline-flex p-2 text-green-500 hover:bg-green-500/10 rounded-md transition-colors"
                    >
                      <MessageCircle size={16} />
                    </a>
                    <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10 ml-2" onClick={() => handleDelete(lead.id)}>
                      <Trash2 size={16} />
                    </Button>
                  </td>
                </tr>
              ))}
              {leadsData?.leads.length === 0 && (
                <tr><td colSpan={6} className="p-8 text-center text-muted-foreground">No leads found.</td></tr>
              )}
            </tbody>
          </table>
        )}
      </div>

      <Dialog open={!!selectedLead} onOpenChange={(o) => !o && setSelectedLead(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Lead Details</DialogTitle>
          </DialogHeader>
          
          {selectedLead && (
            <div className="space-y-6">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-2xl font-bold">{selectedLead.name}</h2>
                  <div className="mt-2 flex items-center gap-2">
                    Status: {getStatusBadge(selectedLead.status)}
                  </div>
                </div>
                <Select value={selectedLead.status} onValueChange={(v) => handleStatusChange(selectedLead.id, v)}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Update Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="new">New</SelectItem>
                    <SelectItem value="in_progress">In Progress</SelectItem>
                    <SelectItem value="converted">Converted</SelectItem>
                    <SelectItem value="closed">Closed</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-muted/50 rounded-xl space-y-4">
                  <div className="flex items-center gap-3 text-sm">
                    <Phone className="text-muted-foreground" size={16} />
                    <span dir="ltr">{selectedLead.phone}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Mail className="text-muted-foreground" size={16} />
                    <span>{selectedLead.email || "No email provided"}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Calendar className="text-muted-foreground" size={16} />
                    <span>{format(new Date(selectedLead.createdAt), 'PPP p')}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Info className="text-muted-foreground" size={16} />
                    <span>Service: {selectedLead.service || "General Inquiry"}</span>
                  </div>
                </div>
                
                <div className="p-4 bg-muted/50 rounded-xl flex flex-col justify-center items-center gap-4">
                  <a 
                    href={`https://wa.me/${selectedLead.phone.replace(/[^0-9]/g, '')}?text=Hello ${selectedLead.name}`}
                    target="_blank" rel="noreferrer"
                    className="w-full py-2 bg-green-500 hover:bg-green-600 text-white rounded-md flex items-center justify-center gap-2 font-bold transition-colors"
                  >
                    <MessageCircle size={18} /> Chat on WhatsApp
                  </a>
                  <a 
                    href={`tel:${selectedLead.phone}`}
                    className="w-full py-2 bg-background border border-border hover:bg-muted text-foreground rounded-md flex items-center justify-center gap-2 font-bold transition-colors"
                  >
                    <Phone size={18} /> Call Lead
                  </a>
                </div>
              </div>

              <div>
                <h3 className="font-bold text-sm text-muted-foreground mb-2">Message / Project Details</h3>
                <div className="p-4 bg-muted/30 rounded-xl min-h-[100px] whitespace-pre-wrap border border-border">
                  {selectedLead.message || <span className="text-muted-foreground italic">No message provided.</span>}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}