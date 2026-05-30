import { useLanguage } from "@/lib/i18n";
import { useCreateLead, useGetSettings } from "@workspace/api-client-react";
import { motion } from "framer-motion";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { 
  Form, FormControl, FormField, FormItem, FormLabel, FormMessage 
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Mail, MapPin, Phone, MessageCircle } from "lucide-react";

const leadSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email").optional().or(z.literal("")),
  phone: z.string().min(8, "Phone is required"),
  service: z.string().optional(),
  message: z.string().optional(),
});

type LeadFormValues = z.infer<typeof leadSchema>;

export function Contact() {
  const { t, lang } = useLanguage();
  const { data: settings } = useGetSettings();
  const createLead = useCreateLead();
  const { toast } = useToast();

  const form = useForm<LeadFormValues>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      service: "",
      message: "",
    }
  });

  const services = [
    { value: "Web Design", labelAr: "تصميم المواقع", labelEn: "Web Design" },
    { value: "E-Commerce", labelAr: "المتاجر الإلكترونية", labelEn: "E-Commerce" },
    { value: "Social Media", labelAr: "تسويق السوشيال ميديا", labelEn: "Social Media Marketing" },
    { value: "Paid Ads", labelAr: "إعلانات مدفوعة", labelEn: "Paid Ads" },
    { value: "Graphic Design", labelAr: "جرافيك ديزين", labelEn: "Graphic Design" },
    { value: "ERP", labelAr: "الأنظمة الإدارية", labelEn: "ERP & Business Systems" },
  ];

  const onSubmit = (data: LeadFormValues) => {
    createLead.mutate({ data }, {
      onSuccess: () => {
        toast({
          title: t("تم الإرسال بنجاح", "Successfully Sent"),
          description: t("سنتواصل معك في أقرب وقت ممكن.", "We will contact you as soon as possible."),
        });
        form.reset();
      },
      onError: () => {
        toast({
          variant: "destructive",
          title: t("حدث خطأ", "Error"),
          description: t("حاول مرة أخرى لاحقاً.", "Please try again later."),
        });
      }
    });
  };

  return (
    <div className="min-h-screen bg-background pt-12 pb-24">
      <div className="container px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">{t("تواصل معنا", "Contact Us")}</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t("هل لديك مشروع في ذهنك؟ دعنا نتحدث عن كيف يمكننا مساعدتك في تحقيقه.", "Have a project in mind? Let's talk about how we can help you bring it to life.")}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-10"
          >
            <div className="glass-card p-8 rounded-3xl h-full">
              <h3 className="text-3xl font-bold mb-8">{t("معلومات التواصل", "Contact Information")}</h3>
              
              <div className="space-y-8">
                {settings?.email && (
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center shrink-0">
                      <Mail />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">{t("البريد الإلكتروني", "Email")}</h4>
                      <a href={`mailto:${settings.email}`} className="text-muted-foreground hover:text-primary transition-colors">{settings.email}</a>
                    </div>
                  </div>
                )}
                
                {settings?.phone && (
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center shrink-0">
                      <Phone />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">{t("رقم الهاتف", "Phone")}</h4>
                      <a href={`tel:${settings.phone}`} className="text-muted-foreground hover:text-primary transition-colors" dir="ltr">{settings.phone}</a>
                    </div>
                  </div>
                )}
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center shrink-0">
                    <MapPin />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">{t("العنوان", "Address")}</h4>
                    <p className="text-muted-foreground">
                      {t("القاهرة، مصر", "Cairo, Egypt")}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-12 p-6 bg-green-500/10 rounded-2xl border border-green-500/20">
                <h4 className="font-bold text-lg mb-2 text-green-500">{t("دعم سريع؟", "Fast Support?")}</h4>
                <p className="text-muted-foreground mb-4 text-sm">
                  {t("تواصل معنا مباشرة عبر الواتساب للحصول على رد سريع.", "Contact us directly via WhatsApp for a quick response.")}
                </p>
                <a 
                  href={`https://wa.me/${settings?.whatsapp || '201000000000'}`}
                  target="_blank" rel="noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 bg-green-500 text-white rounded-full font-bold hover:bg-green-600 transition-colors"
                >
                  <MessageCircle size={20} />
                  WhatsApp
                </a>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="glass-card p-8 md:p-10 rounded-3xl">
              <h3 className="text-3xl font-bold mb-8">{t("أرسل رسالة", "Send a Message")}</h3>
              
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t("الاسم", "Name")}</FormLabel>
                        <FormControl>
                          <Input className="bg-background/50" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t("البريد الإلكتروني", "Email")} ({t("اختياري", "Optional")})</FormLabel>
                          <FormControl>
                            <Input type="email" className="bg-background/50" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t("رقم الهاتف", "Phone")}</FormLabel>
                          <FormControl>
                            <Input className="bg-background/50" {...field} dir="ltr" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="service"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t("الخدمة المطلوبة", "Service Interested In")}</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="bg-background/50">
                              <SelectValue placeholder={t("اختر خدمة...", "Select a service...")} />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {services.map(s => (
                              <SelectItem key={s.value} value={s.value}>
                                {lang === "ar" ? s.labelAr : s.labelEn}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t("تفاصيل المشروع", "Project Details")}</FormLabel>
                        <FormControl>
                          <Textarea 
                            rows={4} 
                            className="bg-background/50 resize-none" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <Button 
                    type="submit" 
                    className="w-full h-14 bg-gradient-brand text-primary-foreground text-lg rounded-full"
                    disabled={createLead.isPending}
                  >
                    {createLead.isPending ? t("جاري الإرسال...", "Sending...") : t("إرسال", "Send Message")}
                  </Button>
                </form>
              </Form>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}