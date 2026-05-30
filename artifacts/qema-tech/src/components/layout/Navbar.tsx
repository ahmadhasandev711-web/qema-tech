import { Link, useLocation } from "wouter";
import { useLanguage } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleLang = () => setLang(lang === "ar" ? "en" : "ar");

  const navLinks = [
    { href: "/", label: t("الرئيسية", "Home") },
    { href: "/portfolio", label: t("أعمالنا", "Portfolio") },
    { href: "/blog", label: t("المدونة", "Blog") },
    { href: "/contact", label: t("اتصل بنا", "Contact") },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold text-gradient font-sans">
          Qema Tech
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-6">
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-primary ${location === link.href ? "text-primary" : "text-muted-foreground"}`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4 border-s border-border ps-4">
            <button 
              onClick={toggleLang}
              className="text-sm font-bold w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
              data-testid="btn-toggle-lang"
            >
              {lang === "ar" ? "EN" : "AR"}
            </button>
            
            <Link href="/contact" className="bg-gradient-brand text-primary-foreground px-6 py-2 rounded-full font-medium hover:opacity-90 transition-opacity">
              {t("ابدأ مشروعك", "Start Your Project")}
            </Link>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 text-foreground"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background border-b border-border overflow-hidden"
          >
            <div className="px-4 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link 
                  key={link.href} 
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-lg font-medium p-2 rounded-md ${location === link.href ? "bg-primary/10 text-primary" : "text-foreground"}`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex items-center justify-between pt-4 border-t border-border mt-2">
                <button 
                  onClick={toggleLang}
                  className="text-sm font-bold px-4 py-2 rounded-md bg-muted"
                >
                  {lang === "ar" ? "Switch to English" : "التبديل للعربية"}
                </button>
                <Link 
                  href="/contact" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="bg-gradient-brand text-primary-foreground px-6 py-2 rounded-full font-medium"
                >
                  {t("ابدأ مشروعك", "Start Your Project")}
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}