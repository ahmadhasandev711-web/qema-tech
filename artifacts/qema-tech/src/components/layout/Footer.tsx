import { Link } from "wouter";
import { useLanguage } from "@/lib/i18n";
import { Instagram, Facebook, Linkedin, MessageCircle } from "lucide-react";
import { useGetSettings } from "@workspace/api-client-react";

export function Footer() {
  const { t } = useLanguage();
  const { data: settings } = useGetSettings();

  return (
    <footer className="bg-card border-t border-border pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="text-3xl font-bold text-gradient font-sans inline-block mb-4">
              Qema Tech
            </Link>
            <p className="text-muted-foreground max-w-sm mb-6">
              {t(
                "نبني مشاريع رقمية تبيع. وكالة تسويق وتطوير رقمي متكاملة تساعدك على النمو في العصر الرقمي.",
                "We build digital products that sell. A full-service digital marketing and development agency helping you grow in the digital age."
              )}
            </p>
            <div className="flex items-center gap-4">
              {settings?.instagram && (
                <a href={settings.instagram} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-colors">
                  <Instagram size={20} />
                </a>
              )}
              {settings?.facebook && (
                <a href={settings.facebook} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-colors">
                  <Facebook size={20} />
                </a>
              )}
              {settings?.linkedin && (
                <a href={settings.linkedin} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-colors">
                  <Linkedin size={20} />
                </a>
              )}
              {settings?.whatsapp && (
                <a href={`https://wa.me/${settings.whatsapp}`} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-colors">
                  <MessageCircle size={20} />
                </a>
              )}
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-bold text-foreground mb-4">{t("روابط سريعة", "Quick Links")}</h4>
            <ul className="space-y-3">
              <li><Link href="/" className="text-muted-foreground hover:text-primary transition-colors">{t("الرئيسية", "Home")}</Link></li>
              <li><Link href="/portfolio" className="text-muted-foreground hover:text-primary transition-colors">{t("أعمالنا", "Portfolio")}</Link></li>
              <li><Link href="/blog" className="text-muted-foreground hover:text-primary transition-colors">{t("المدونة", "Blog")}</Link></li>
              <li><Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">{t("اتصل بنا", "Contact")}</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold text-foreground mb-4">{t("تواصل معنا", "Contact Us")}</h4>
            <ul className="space-y-3 text-muted-foreground">
              {settings?.email && <li><a href={`mailto:${settings.email}`} className="hover:text-primary transition-colors">{settings.email}</a></li>}
              {settings?.phone && <li dir="ltr" className="text-left md:text-right w-fit">{settings.phone}</li>}
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Qema Tech. {t("جميع الحقوق محفوظة", "All rights reserved.")}
          </p>
        </div>
      </div>
    </footer>
  );
}