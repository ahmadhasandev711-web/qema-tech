import { useState } from "react";
import { useListProjects, useCreateProject, useUpdateProject, useDeleteProject, getListProjectsQueryKey } from "@workspace/api-client-react";
import { format } from "date-fns";
import { useQueryClient } from "@tanstack/react-query";
import { Plus, Edit2, Trash2, CheckCircle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Project } from "@workspace/api-client-react/src/generated/api.schemas";

const projectSchema = z.object({
  titleAr: z.string().min(1, "Required"),
  titleEn: z.string().min(1, "Required"),
  slug: z.string().min(1, "Required"),
  category: z.string().min(1, "Required"),
  coverImage: z.string().optional(),
  clientName: z.string().optional(),
  duration: z.string().optional(),
  technologies: z.string().optional(), // We'll split by comma
  descriptionAr: z.string().optional(),
  descriptionEn: z.string().optional(),
  published: z.boolean().default(true),
});

type FormValues = z.infer<typeof projectSchema>;

export function PortfolioAdmin() {
  const [isOpen, setIsOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const { data: projects, isLoading } = useListProjects({ admin: true });
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const createMut = useCreateProject();
  const updateMut = useUpdateProject();
  const deleteMut = useDeleteProject();

  const form = useForm<FormValues>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      titleAr: "", titleEn: "", slug: "", category: "Web Design",
      coverImage: "", clientName: "", duration: "", technologies: "",
      descriptionAr: "", descriptionEn: "", published: true
    }
  });

  const openNew = () => {
    setEditingId(null);
    form.reset({
      titleAr: "", titleEn: "", slug: "", category: "Web Design",
      coverImage: "", clientName: "", duration: "", technologies: "",
      descriptionAr: "", descriptionEn: "", published: true
    });
    setIsOpen(true);
  };

  const openEdit = (p: Project) => {
    setEditingId(p.id);
    form.reset({
      titleAr: p.titleAr,
      titleEn: p.titleEn,
      slug: p.slug,
      category: p.category,
      coverImage: p.coverImage || "",
      clientName: p.clientName || "",
      duration: p.duration || "",
      technologies: p.technologies?.join(", ") || "",
      descriptionAr: p.descriptionAr || "",
      descriptionEn: p.descriptionEn || "",
      published: p.published
    });
    setIsOpen(true);
  };

  const onSubmit = (data: FormValues) => {
    const payload = {
      ...data,
      technologies: data.technologies ? data.technologies.split(",").map(t => t.trim()) : []
    };

    if (editingId) {
      updateMut.mutate({ id: editingId, data: payload }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListProjectsQueryKey({ admin: true }) });
          setIsOpen(false);
          toast({ title: "Updated successfully" });
        }
      });
    } else {
      createMut.mutate({ data: payload }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListProjectsQueryKey({ admin: true }) });
          setIsOpen(false);
          toast({ title: "Created successfully" });
        }
      });
    }
  };

  const handleDelete = (id: number) => {
    if (confirm("Are you sure?")) {
      deleteMut.mutate({ id }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListProjectsQueryKey({ admin: true }) });
          toast({ title: "Deleted successfully" });
        }
      });
    }
  };

  // Auto-generate slug from English title
  const titleEn = form.watch("titleEn");
  const onTitleEnBlur = () => {
    if (!form.getValues("slug") && titleEn) {
      form.setValue("slug", titleEn.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Portfolio Projects</h1>
        <Button onClick={openNew} className="gap-2">
          <Plus size={16} /> Add Project
        </Button>
      </div>

      <div className="bg-card border border-border rounded-xl overflow-hidden shadow-sm">
        {isLoading ? (
          <div className="p-8 text-center">Loading...</div>
        ) : (
          <table className="w-full text-left">
            <thead className="bg-muted/50 border-b border-border">
              <tr>
                <th className="p-4 font-medium text-muted-foreground w-16">Cover</th>
                <th className="p-4 font-medium text-muted-foreground">Title</th>
                <th className="p-4 font-medium text-muted-foreground">Category</th>
                <th className="p-4 font-medium text-muted-foreground">Status</th>
                <th className="p-4 font-medium text-muted-foreground text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {projects?.map(project => (
                <tr key={project.id} className="hover:bg-muted/30">
                  <td className="p-4">
                    <img src={project.coverImage || ""} alt="" className="w-12 h-12 rounded object-cover bg-muted" />
                  </td>
                  <td className="p-4">
                    <div className="font-bold">{project.titleEn}</div>
                    <div className="text-sm text-muted-foreground" dir="rtl">{project.titleAr}</div>
                  </td>
                  <td className="p-4"><Badge variant="outline">{project.category}</Badge></td>
                  <td className="p-4">
                    {project.published ? 
                      <Badge variant="secondary" className="bg-green-500/20 text-green-500 hover:bg-green-500/30 gap-1"><CheckCircle size={12}/> Published</Badge> : 
                      <Badge variant="secondary" className="bg-gray-500/20 text-gray-400 hover:bg-gray-500/30 gap-1"><XCircle size={12}/> Draft</Badge>
                    }
                  </td>
                  <td className="p-4 text-right">
                    <Button variant="ghost" size="icon" onClick={() => openEdit(project)}>
                      <Edit2 size={16} />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10" onClick={() => handleDelete(project.id)}>
                      <Trash2 size={16} />
                    </Button>
                  </td>
                </tr>
              ))}
              {projects?.length === 0 && (
                <tr><td colSpan={5} className="p-8 text-center text-muted-foreground">No projects found.</td></tr>
              )}
            </tbody>
          </table>
        )}
      </div>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingId ? "Edit Project" : "New Project"}</DialogTitle>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <FormField control={form.control} name="titleEn" render={({field}) => (
                  <FormItem><FormLabel>Title (English)</FormLabel><FormControl><Input {...field} onBlur={(e) => {field.onBlur(); onTitleEnBlur();}} /></FormControl><FormMessage/></FormItem>
                )}/>
                <FormField control={form.control} name="titleAr" render={({field}) => (
                  <FormItem><FormLabel>Title (Arabic)</FormLabel><FormControl><Input {...field} dir="rtl" /></FormControl><FormMessage/></FormItem>
                )}/>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <FormField control={form.control} name="slug" render={({field}) => (
                  <FormItem><FormLabel>Slug</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage/></FormItem>
                )}/>
                <FormField control={form.control} name="category" render={({field}) => (
                  <FormItem><FormLabel>Category</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage/></FormItem>
                )}/>
              </div>

              <FormField control={form.control} name="coverImage" render={({field}) => (
                <FormItem><FormLabel>Cover Image URL</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage/></FormItem>
              )}/>

              <div className="grid grid-cols-2 gap-4">
                <FormField control={form.control} name="clientName" render={({field}) => (
                  <FormItem><FormLabel>Client Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage/></FormItem>
                )}/>
                <FormField control={form.control} name="duration" render={({field}) => (
                  <FormItem><FormLabel>Duration</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage/></FormItem>
                )}/>
              </div>

              <FormField control={form.control} name="technologies" render={({field}) => (
                <FormItem><FormLabel>Technologies (comma separated)</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage/></FormItem>
              )}/>

              <FormField control={form.control} name="descriptionEn" render={({field}) => (
                <FormItem><FormLabel>Description (English)</FormLabel><FormControl><Textarea rows={4} {...field} /></FormControl><FormMessage/></FormItem>
              )}/>
              
              <FormField control={form.control} name="descriptionAr" render={({field}) => (
                <FormItem><FormLabel>Description (Arabic)</FormLabel><FormControl><Textarea rows={4} {...field} dir="rtl" /></FormControl><FormMessage/></FormItem>
              )}/>

              <FormField control={form.control} name="published" render={({field}) => (
                <FormItem className="flex items-center gap-3 space-y-0 rounded-md border p-4">
                  <FormControl><Switch checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                  <FormLabel className="font-medium cursor-pointer">Published to public site</FormLabel>
                </FormItem>
              )}/>

              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>Cancel</Button>
                <Button type="submit" disabled={createMut.isPending || updateMut.isPending}>
                  {editingId ? "Update Project" : "Create Project"}
                </Button>
              </div>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </div>
  );
}