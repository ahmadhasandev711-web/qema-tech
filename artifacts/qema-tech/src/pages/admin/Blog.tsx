import { useState } from "react";
import { useListBlogPosts, useListBlogCategories, useCreateBlogPost, useUpdateBlogPost, useDeleteBlogPost, getListBlogPostsQueryKey } from "@workspace/api-client-react";
import { format } from "date-fns";
import { useQueryClient } from "@tanstack/react-query";
import { Plus, Edit2, Trash2, CheckCircle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { BlogPost } from "@workspace/api-client-react/src/generated/api.schemas";

const postSchema = z.object({
  titleAr: z.string().min(1, "Required"),
  titleEn: z.string().min(1, "Required"),
  slug: z.string().min(1, "Required"),
  categoryId: z.coerce.number().optional(),
  coverImage: z.string().optional(),
  excerptAr: z.string().optional(),
  excerptEn: z.string().optional(),
  contentAr: z.string().optional(),
  contentEn: z.string().optional(),
  published: z.boolean().default(true),
});

type FormValues = z.infer<typeof postSchema>;

export function BlogAdmin() {
  const [isOpen, setIsOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  
  const { data: blogData, isLoading } = useListBlogPosts({ admin: true, limit: 100 });
  const { data: categories } = useListBlogCategories();
  
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const createMut = useCreateBlogPost();
  const updateMut = useUpdateBlogPost();
  const deleteMut = useDeleteBlogPost();

  const form = useForm<FormValues>({
    resolver: zodResolver(postSchema),
    defaultValues: {
      titleAr: "", titleEn: "", slug: "", categoryId: undefined,
      coverImage: "", excerptAr: "", excerptEn: "", contentAr: "", contentEn: "",
      published: true
    }
  });

  const openNew = () => {
    setEditingId(null);
    form.reset({
      titleAr: "", titleEn: "", slug: "", categoryId: undefined,
      coverImage: "", excerptAr: "", excerptEn: "", contentAr: "", contentEn: "",
      published: true
    });
    setIsOpen(true);
  };

  const openEdit = (p: BlogPost) => {
    setEditingId(p.id);
    form.reset({
      titleAr: p.titleAr,
      titleEn: p.titleEn,
      slug: p.slug,
      categoryId: p.categoryId || undefined,
      coverImage: p.coverImage || "",
      excerptAr: p.excerptAr || "",
      excerptEn: p.excerptEn || "",
      contentAr: p.contentAr || "",
      contentEn: p.contentEn || "",
      published: p.published
    });
    setIsOpen(true);
  };

  const onSubmit = (data: FormValues) => {
    if (editingId) {
      updateMut.mutate({ id: editingId, data }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListBlogPostsQueryKey({ admin: true }) });
          setIsOpen(false);
          toast({ title: "Updated successfully" });
        }
      });
    } else {
      createMut.mutate({ data }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListBlogPostsQueryKey({ admin: true }) });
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
          queryClient.invalidateQueries({ queryKey: getListBlogPostsQueryKey({ admin: true }) });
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
        <h1 className="text-3xl font-bold">Blog Posts</h1>
        <Button onClick={openNew} className="gap-2">
          <Plus size={16} /> New Post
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
              {blogData?.posts.map(post => (
                <tr key={post.id} className="hover:bg-muted/30">
                  <td className="p-4">
                    <img src={post.coverImage || ""} alt="" className="w-12 h-12 rounded object-cover bg-muted" />
                  </td>
                  <td className="p-4">
                    <div className="font-bold">{post.titleEn}</div>
                    <div className="text-sm text-muted-foreground" dir="rtl">{post.titleAr}</div>
                  </td>
                  <td className="p-4">
                    <Badge variant="outline">{post.category?.nameEn || "Uncategorized"}</Badge>
                  </td>
                  <td className="p-4">
                    {post.published ? 
                      <Badge variant="secondary" className="bg-green-500/20 text-green-500 hover:bg-green-500/30 gap-1"><CheckCircle size={12}/> Published</Badge> : 
                      <Badge variant="secondary" className="bg-gray-500/20 text-gray-400 hover:bg-gray-500/30 gap-1"><XCircle size={12}/> Draft</Badge>
                    }
                  </td>
                  <td className="p-4 text-right">
                    <Button variant="ghost" size="icon" onClick={() => openEdit(post)}>
                      <Edit2 size={16} />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10" onClick={() => handleDelete(post.id)}>
                      <Trash2 size={16} />
                    </Button>
                  </td>
                </tr>
              ))}
              {blogData?.posts.length === 0 && (
                <tr><td colSpan={5} className="p-8 text-center text-muted-foreground">No posts found.</td></tr>
              )}
            </tbody>
          </table>
        )}
      </div>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingId ? "Edit Post" : "New Post"}</DialogTitle>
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
                <FormField control={form.control} name="categoryId" render={({field}) => (
                  <FormItem>
                    <FormLabel>Category</FormLabel>
                    <Select onValueChange={(val) => field.onChange(Number(val))} value={field.value?.toString() || ""}>
                      <FormControl><SelectTrigger><SelectValue placeholder="Select..."/></SelectTrigger></FormControl>
                      <SelectContent>
                        {categories?.map(c => <SelectItem key={c.id} value={c.id.toString()}>{c.nameEn}</SelectItem>)}
                      </SelectContent>
                    </Select>
                    <FormMessage/>
                  </FormItem>
                )}/>
              </div>

              <FormField control={form.control} name="coverImage" render={({field}) => (
                <FormItem><FormLabel>Cover Image URL</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage/></FormItem>
              )}/>

              <div className="grid grid-cols-2 gap-4">
                <FormField control={form.control} name="excerptEn" render={({field}) => (
                  <FormItem><FormLabel>Excerpt (English)</FormLabel><FormControl><Textarea rows={3} {...field} /></FormControl><FormMessage/></FormItem>
                )}/>
                <FormField control={form.control} name="excerptAr" render={({field}) => (
                  <FormItem><FormLabel>Excerpt (Arabic)</FormLabel><FormControl><Textarea rows={3} {...field} dir="rtl" /></FormControl><FormMessage/></FormItem>
                )}/>
              </div>

              <FormField control={form.control} name="contentEn" render={({field}) => (
                <FormItem><FormLabel>Content HTML (English)</FormLabel><FormControl><Textarea rows={8} className="font-mono text-sm" {...field} /></FormControl><FormMessage/></FormItem>
              )}/>
              
              <FormField control={form.control} name="contentAr" render={({field}) => (
                <FormItem><FormLabel>Content HTML (Arabic)</FormLabel><FormControl><Textarea rows={8} className="font-mono text-sm" {...field} dir="rtl" /></FormControl><FormMessage/></FormItem>
              )}/>

              <FormField control={form.control} name="published" render={({field}) => (
                <FormItem className="flex items-center gap-3 space-y-0 rounded-md border p-4">
                  <FormControl><Switch checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                  <FormLabel className="font-medium cursor-pointer">Published</FormLabel>
                </FormItem>
              )}/>

              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>Cancel</Button>
                <Button type="submit" disabled={createMut.isPending || updateMut.isPending}>
                  {editingId ? "Update Post" : "Create Post"}
                </Button>
              </div>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </div>
  );
}