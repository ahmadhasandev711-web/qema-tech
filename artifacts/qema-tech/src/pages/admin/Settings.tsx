import { useEffect } from "react";
import { useGetSettings, useUpdateSettings, getGetSettingsQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const settingsSchema = z.object({
  phone: z.string().min(1, "Required"),
  email: z.string().email("Invalid email"),
  whatsapp: z.string().min(1, "Required"),
  instagram: z.string().optional(),
  facebook: z.string().optional(),
  linkedin: z.string().optional(),
  heroStatsClients: z.coerce.number().min(0),
  heroStatsProjects: z.coerce.number().min(0),
  heroStatsSatisfaction: z.coerce.number().min(0).max(100),
  heroStatsGrowth: z.coerce.number().min(0),
});

type FormValues = z.infer<typeof settingsSchema>;

export function SettingsAdmin() {
  const { data: settings, isLoading } = useGetSettings();
  const updateMut = useUpdateSettings();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      phone: "", email: "", whatsapp: "",
      instagram: "", facebook: "", linkedin: "",
      heroStatsClients: 100, heroStatsProjects: 250, 
      heroStatsSatisfaction: 99, heroStatsGrowth: 10
    }
  });

  useEffect(() => {
    if (settings) {
      form.reset({
        phone: settings.phone,
        email: settings.email,
        whatsapp: settings.whatsapp,
        instagram: settings.instagram,
        facebook: settings.facebook,
        linkedin: settings.linkedin,
        heroStatsClients: settings.heroStatsClients,
        heroStatsProjects: settings.heroStatsProjects,
        heroStatsSatisfaction: settings.heroStatsSatisfaction,
        heroStatsGrowth: settings.heroStatsGrowth,
      });
    }
  }, [settings, form]);

  const onSubmit = (data: FormValues) => {
    updateMut.mutate({ data }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetSettingsQueryKey() });
        toast({ title: "Settings updated successfully" });
      }
    });
  };

  if (isLoading) return <div className="p-8">Loading...</div>;

  return (
    <div className="max-w-4xl space-y-6">
      <h1 className="text-3xl font-bold">Site Settings</h1>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          
          <div className="bg-card border border-border p-6 rounded-2xl shadow-sm space-y-6">
            <h2 className="text-xl font-bold border-b border-border pb-4">Contact Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField control={form.control} name="email" render={({field}) => (
                <FormItem><FormLabel>Primary Email</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage/></FormItem>
              )}/>
              <FormField control={form.control} name="phone" render={({field}) => (
                <FormItem><FormLabel>Phone Number</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage/></FormItem>
              )}/>
              <FormField control={form.control} name="whatsapp" render={({field}) => (
                <FormItem>
                  <FormLabel>WhatsApp Number</FormLabel>
                  <FormControl><Input {...field} placeholder="e.g. 201000000000" /></FormControl>
                  <FormDescription>Include country code without +</FormDescription>
                  <FormMessage/>
                </FormItem>
              )}/>
            </div>
          </div>

          <div className="bg-card border border-border p-6 rounded-2xl shadow-sm space-y-6">
            <h2 className="text-xl font-bold border-b border-border pb-4">Social Links</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField control={form.control} name="instagram" render={({field}) => (
                <FormItem><FormLabel>Instagram URL</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage/></FormItem>
              )}/>
              <FormField control={form.control} name="facebook" render={({field}) => (
                <FormItem><FormLabel>Facebook URL</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage/></FormItem>
              )}/>
              <FormField control={form.control} name="linkedin" render={({field}) => (
                <FormItem><FormLabel>LinkedIn URL</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage/></FormItem>
              )}/>
            </div>
          </div>

          <div className="bg-card border border-border p-6 rounded-2xl shadow-sm space-y-6">
            <h2 className="text-xl font-bold border-b border-border pb-4">Hero Statistics</h2>
            <p className="text-sm text-muted-foreground mb-4">These numbers appear on the landing page.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              <FormField control={form.control} name="heroStatsClients" render={({field}) => (
                <FormItem><FormLabel>Clients Count</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage/></FormItem>
              )}/>
              <FormField control={form.control} name="heroStatsProjects" render={({field}) => (
                <FormItem><FormLabel>Projects Count</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage/></FormItem>
              )}/>
              <FormField control={form.control} name="heroStatsSatisfaction" render={({field}) => (
                <FormItem><FormLabel>Satisfaction %</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage/></FormItem>
              )}/>
              <FormField control={form.control} name="heroStatsGrowth" render={({field}) => (
                <FormItem><FormLabel>Growth Multiplier (x)</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage/></FormItem>
              )}/>
            </div>
          </div>

          <Button type="submit" size="lg" disabled={updateMut.isPending}>
            {updateMut.isPending ? "Saving..." : "Save Settings"}
          </Button>

        </form>
      </Form>
    </div>
  );
}