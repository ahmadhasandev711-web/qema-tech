import { useLanguage } from "@/lib/i18n";
import { useGetSettings, useListProjects, useListBlogPosts } from "@workspace/api-client-react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { 
  Monitor, ShoppingCart, Share2, TrendingUp, Palette, LayoutGrid, 
  BarChart2, Users, Tags, Headphones, Star, ArrowLeft, ArrowRight
} from "lucide-react";
import { format } from "date-fns";

export function Home() {
  const { t, isRtl, lang } = useLanguage();
  const { data: settings } = useGetSettings();
  const { data: portfolioProjects } = useListProjects({ limit: 6 });
  const { data: blogData } = useListBlogPosts({ limit: 3 });

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.5 }
  };

  const services = [
    { icon: Monitor, titleAr: "تصميم المواقع", titleEn: "Web Design" },
    { icon: ShoppingCart, titleAr: "المتاجر الإلكترونية", titleEn: "E-Commerce" },
    { icon: Share2, titleAr: "تسويق السوشيال ميديا", titleEn: "Social Media Marketing" },
    { icon: TrendingUp, titleAr: "إعلانات مدفوعة", titleEn: "Paid Ads" },
    { icon: Palette, titleAr: "جرافيك ديزين", titleEn: "Graphic Design" },
    { icon: LayoutGrid, titleAr: "الأنظمة الإدارية", titleEn: "ERP & Business Systems" },
  ];

  const whyUs = [
    { icon: BarChart2, titleAr: "نتائج قابلة للقياس", titleEn: "Measurable Results", descAr: "نركز على العائد على الاستثمار", descEn: "We focus on ROI" },
    { icon: Users, titleAr: "فريق متخصص", titleEn: "Expert Team", descAr: "خبراء في كل مجال", descEn: "Experts in every field" },
    { icon: Tags, titleAr: "أسعار مرنة", titleEn: "Flexible Pricing", descAr: "باقات تناسب ميزانيتك", descEn: "Packages that fit your budget" },
    { icon: Headphones, titleAr: "دعم مستمر", titleEn: "Ongoing Support", descAr: "نحن معك خطوة بخطوة", descEn: "We are with you step by step" },
  ];

  const testimonials = [
    { name: "أحمد المنصوري", role: "مؤسس Luxe Boutique", quote: "الفريق متميز جداً وحقق نتائج فوق التوقعات في وقت قياسي." },
    { name: "سارة عبد الله", role: "مديرة تسويق TechVision", quote: "تصميم الموقع الجديد ضاعف المبيعات، شكراً قيمة تك!" },
    { name: "محمود حسن", role: "CEO at BuildTech", quote: "أفضل وكالة تعاملت معها، التزام بالمواعيد واحترافية عالية." },
    { name: "كريم علي", role: "صاحب مطعم Foodies", quote: "حملات السوشيال ميديا أحدثت فرقاً كبيراً في عدد الزيارات للمطعم." },
    { name: "نور إبراهيم", role: "مؤسسة Beauty Glow", quote: "المتجر الإلكتروني رائع وسهل الاستخدام للعملاء." },
    { name: "طارق سعيد", role: "مدير عام GlobalTrade", quote: "نظام ERP الذي تم تطويره سهل علينا إدارة الشركة بشكل كامل." },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-hero">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-background/50 backdrop-blur-sm"></div>
        
        <div className="container relative z-10 px-4 pt-20">
          <motion.div 
            className="max-w-4xl mx-auto text-center"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-gradient pb-2 leading-tight">
              {t("نبني مشاريع رقمية تبيع", "We Build Digital Products That Sell")}
            </h1>
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              {t("وكالة قيمة تك الرقمية - بوابتك للنمو في العصر الرقمي بتصميمات عصرية وحلول تقنية متكاملة.", "Qema Tech Digital Agency - Your gateway to growth in the digital age with modern designs and integrated technical solutions.")}
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <Link href="/contact" className="w-full sm:w-auto px-8 py-4 bg-gradient-brand text-primary-foreground rounded-full font-bold text-lg hover:scale-105 transition-transform">
                {t("ابدأ مشروعك", "Start Your Project")}
              </Link>
              <Link href="/portfolio" className="w-full sm:w-auto px-8 py-4 bg-transparent border-2 border-primary/50 text-foreground rounded-full font-bold text-lg hover:bg-primary/10 transition-colors">
                {t("شوف شغلنا", "View Our Work")}
              </Link>
            </div>
            
            {/* Stat Badges */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="glass-card p-4 rounded-2xl flex flex-col items-center">
                <span className="text-3xl font-bold text-primary">+{settings?.heroStatsClients || 100}</span>
                <span className="text-sm text-muted-foreground">{t("عميل راضي", "Happy Clients")}</span>
              </div>
              <div className="glass-card p-4 rounded-2xl flex flex-col items-center">
                <span className="text-3xl font-bold text-secondary">+{settings?.heroStatsProjects || 250}</span>
                <span className="text-sm text-muted-foreground">{t("مشروع", "Projects")}</span>
              </div>
              <div className="glass-card p-4 rounded-2xl flex flex-col items-center">
                <span className="text-3xl font-bold text-accent">{settings?.heroStatsSatisfaction || 99}%</span>
                <span className="text-sm text-muted-foreground">{t("رضا", "Satisfaction")}</span>
              </div>
              <div className="glass-card p-4 rounded-2xl flex flex-col items-center">
                <span className="text-3xl font-bold text-primary">{settings?.heroStatsGrowth || 10}x</span>
                <span className="text-sm text-muted-foreground">{t("نمو", "Growth")}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-background">
        <div className="container px-4">
          <motion.div className="text-center mb-16" {...fadeIn}>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">{t("خدماتنا", "Our Services")}</h2>
            <div className="w-24 h-1 bg-gradient-brand mx-auto rounded-full"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div 
                  key={index}
                  className="glass-card p-8 rounded-2xl border-t-2 border-t-primary/50 hover:border-t-primary hover:shadow-[0_0_30px_rgba(108,99,255,0.15)] hover:-translate-y-2 transition-all duration-300 group"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <Icon size={32} className="text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{lang === "ar" ? service.titleAr : service.titleEn}</h3>
                  <p className="text-muted-foreground">
                    {t("نقدم حلولاً مبتكرة تناسب احتياجات عملك وتساعدك على التفوق في السوق.", "We provide innovative solutions tailored to your business needs, helping you excel in the market.")}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Portfolio Preview Section */}
      <section className="py-24 bg-card">
        <div className="container px-4">
          <div className="flex justify-between items-end mb-12">
            <motion.div {...fadeIn}>
              <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">{t("من شغلنا", "Our Work")}</h2>
              <div className="w-24 h-1 bg-gradient-brand rounded-full"></div>
            </motion.div>
            <Link href="/portfolio" className="hidden md:flex items-center gap-2 text-primary hover:text-primary/80 font-medium">
              {t("شوف كل الأعمال", "View All Work")} {isRtl ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {portfolioProjects?.map((project, index) => (
              <motion.div 
                key={project.id}
                className="group relative overflow-hidden rounded-2xl aspect-[4/3] glass-card"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <img 
                  src={project.coverImage || "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800"} 
                  alt={lang === "ar" ? project.titleAr : project.titleEn}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-80"></div>
                <div className="absolute inset-0 p-8 flex flex-col justify-end translate-y-8 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="px-3 py-1 bg-primary/20 text-primary border border-primary/30 rounded-full text-xs font-bold w-fit mb-3">
                    {project.category}
                  </span>
                  <h3 className="text-2xl font-bold text-foreground mb-4">{lang === "ar" ? project.titleAr : project.titleEn}</h3>
                  <Link href={`/portfolio/${project.slug}`} className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-fit px-6 py-2 bg-foreground text-background rounded-full font-bold">
                    {t("عرض", "View")}
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-12 text-center md:hidden">
            <Link href="/portfolio" className="inline-flex items-center gap-2 px-6 py-3 border border-primary text-primary rounded-full hover:bg-primary/10">
              {t("شوف كل الأعمال", "View All Work")} {isRtl ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
            </Link>
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section className="py-24 bg-background overflow-hidden">
        <div className="container px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeIn}>
              <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
                {t("ليه تختار", "Why Choose")} <span className="text-primary">Qema Tech</span>{t("؟", "?")}
              </h2>
              <p className="text-lg text-muted-foreground mb-12">
                {t("نحن لا نبني مجرد مواقع وتطبيقات، بل نبني أعمالاً ناجحة تحقق أرباحاً وتنمو باستمرار.", "We don't just build websites and apps, we build successful businesses that generate profit and grow continuously.")}
              </p>
              
              <div className="space-y-8">
                {whyUs.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div key={i} className="flex gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex-shrink-0 flex items-center justify-center">
                        <Icon className="text-primary" />
                      </div>
                      <div>
                        <h4 className="text-xl font-bold mb-2">{lang === "ar" ? item.titleAr : item.titleEn}</h4>
                        <p className="text-muted-foreground">{lang === "ar" ? item.descAr : item.descEn}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </motion.div>
            
            <motion.div 
              className="relative"
              initial={{ opacity: 0, x: isRtl ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="aspect-square rounded-full border border-primary/20 absolute -inset-8 animate-spin-slow"></div>
              <div className="aspect-square rounded-full border border-secondary/20 absolute -inset-16 animate-spin-slow" style={{ animationDirection: 'reverse' }}></div>
              <div className="aspect-square rounded-3xl overflow-hidden glass-card p-4 rotate-3 relative z-10">
                <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800" alt="Team" className="w-full h-full object-cover rounded-xl" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-card overflow-hidden">
        <div className="container px-4 mb-16 text-center">
          <motion.div {...fadeIn}>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">{t("آراء شركاء النجاح", "Testimonials")}</h2>
            <div className="w-24 h-1 bg-gradient-brand mx-auto rounded-full"></div>
          </motion.div>
        </div>
        
        <div className="relative flex overflow-x-hidden group">
          <motion.div 
            className="flex gap-6 px-3 whitespace-nowrap"
            animate={{ x: isRtl ? ["0%", "50%"] : ["0%", "-50%"] }}
            transition={{ repeat: Infinity, ease: "linear", duration: 40 }}
          >
            {[...testimonials, ...testimonials].map((t, i) => (
              <div key={i} className="glass-card p-8 rounded-2xl w-80 shrink-0 whitespace-normal inline-block">
                <div className="flex gap-1 text-accent mb-4">
                  {[1,2,3,4,5].map(star => <Star key={star} size={16} fill="currentColor" />)}
                </div>
                <p className="text-lg mb-6 leading-relaxed">"{t.quote}"</p>
                <div>
                  <h4 className="font-bold text-foreground">{t.name}</h4>
                  <p className="text-sm text-muted-foreground">{t.role}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Blog Preview Section */}
      <section className="py-24 bg-background">
        <div className="container px-4">
          <div className="flex justify-between items-end mb-12">
            <motion.div {...fadeIn}>
              <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">{t("أحدث المقالات", "Latest Articles")}</h2>
              <div className="w-24 h-1 bg-gradient-brand rounded-full"></div>
            </motion.div>
            <Link href="/blog" className="hidden md:flex items-center gap-2 text-primary hover:text-primary/80 font-medium">
              {t("كل المقالات", "View All Posts")} {isRtl ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogData?.posts.map((post, index) => (
              <motion.article 
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card rounded-2xl overflow-hidden group flex flex-col"
              >
                <Link href={`/blog/${post.slug}`} className="block aspect-[16/10] overflow-hidden relative">
                  <img 
                    src={post.coverImage || "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=800"} 
                    alt=""
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {post.category && (
                    <span className="absolute top-4 right-4 px-3 py-1 bg-background/80 backdrop-blur text-foreground text-xs font-bold rounded-full">
                      {lang === "ar" ? post.category.nameAr : post.category.nameEn}
                    </span>
                  )}
                </Link>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="text-xs text-muted-foreground mb-3">
                    {format(new Date(post.createdAt), 'MMMM d, yyyy')}
                  </div>
                  <Link href={`/blog/${post.slug}`} className="block mb-3">
                    <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                      {lang === "ar" ? post.titleAr : post.titleEn}
                    </h3>
                  </Link>
                  <p className="text-muted-foreground line-clamp-3 mb-6 flex-1">
                    {lang === "ar" ? post.excerptAr : post.excerptEn}
                  </p>
                  <Link href={`/blog/${post.slug}`} className="text-primary font-bold text-sm hover:underline w-fit">
                    {t("اقرأ المزيد", "Read More")}
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
          
          <div className="mt-12 text-center md:hidden">
            <Link href="/blog" className="inline-flex items-center gap-2 px-6 py-3 border border-primary text-primary rounded-full hover:bg-primary/10">
              {t("كل المقالات", "View All Posts")} {isRtl ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-gradient-brand text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1557683316-973673baf926?w=1200')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="container relative z-10 px-4 text-center">
          <motion.div {...fadeIn}>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">{t("جاهز تبدأ مشروعك؟", "Ready to Start Your Project?")}</h2>
            <p className="text-xl mb-12 opacity-90 max-w-2xl mx-auto">
              {t("تواصل معنا الآن لنبدأ رحلة نجاحك الرقمي معاً.", "Contact us now to start your digital success journey together.")}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link href="/contact" className="w-full sm:w-auto px-10 py-4 bg-background text-foreground rounded-full font-bold text-lg hover:scale-105 transition-transform shadow-xl">
                {t("تواصل معنا", "Contact Us")}
              </Link>
              <a 
                href={`https://wa.me/${settings?.whatsapp || '201000000000'}`} 
                target="_blank" rel="noreferrer"
                className="w-full sm:w-auto px-10 py-4 bg-green-500 text-white rounded-full font-bold text-lg hover:scale-105 transition-transform shadow-xl flex items-center justify-center gap-2"
              >
                WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}