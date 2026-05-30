import { useLanguage } from "@/lib/i18n";
import { useGetProjectBySlug } from "@workspace/api-client-react";
import { Link, useParams } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Calendar, User, Tag, Layers } from "lucide-react";

export function ProjectDetail() {
  const { slug } = useParams();
  const { t, lang, isRtl } = useLanguage();
  
  const { data: project, isLoading, error } = useGetProjectBySlug(slug || "");

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center"><div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div></div>;
  }

  if (error || !project) {
    return <div className="min-h-screen flex items-center justify-center text-xl">{t("المشروع غير موجود", "Project not found")}</div>;
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Cover */}
      <div className="w-full h-[60vh] relative">
        <img 
          src={project.coverImage || "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1600"} 
          alt={lang === "ar" ? project.titleAr : project.titleEn}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent"></div>
        
        <div className="absolute bottom-0 left-0 right-0 p-8 container">
          <Link href="/portfolio" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-6 transition-colors">
            {isRtl ? <ArrowRight size={16} /> : <ArrowLeft size={16} />}
            {t("العودة للأعمال", "Back to Portfolio")}
          </Link>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="px-4 py-1.5 bg-primary text-primary-foreground rounded-full text-sm font-bold mb-4 inline-block">
              {project.category}
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-foreground">
              {lang === "ar" ? project.titleAr : project.titleEn}
            </h1>
          </motion.div>
        </div>
      </div>

      <div className="container px-4 mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Content */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-6">{t("عن المشروع", "About the Project")}</h2>
            <div className="prose prose-invert prose-lg max-w-none text-muted-foreground whitespace-pre-wrap">
              {lang === "ar" ? project.descriptionAr : project.descriptionEn}
            </div>

            {project.results && project.results.length > 0 && (
              <div className="mt-16">
                <h2 className="text-2xl font-bold mb-8">{t("النتائج", "Results")}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {project.results.map((res, i) => (
                    <div key={i} className="glass-card p-6 rounded-2xl text-center border-t-2 border-t-primary">
                      <div className="text-4xl font-bold text-gradient mb-2">{res.value}</div>
                      <div className="text-sm text-muted-foreground">{lang === "ar" ? res.labelAr : res.labelEn}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {project.gallery && project.gallery.length > 0 && (
              <div className="mt-16">
                <h2 className="text-2xl font-bold mb-8">{t("معرض الصور", "Gallery")}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {project.gallery.map((img, i) => (
                    <img key={i} src={img} alt="" className="rounded-xl w-full aspect-video object-cover" />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div>
            <div className="glass-card p-8 rounded-3xl sticky top-28">
              <h3 className="text-xl font-bold mb-6 pb-4 border-b border-border">{t("تفاصيل المشروع", "Project Details")}</h3>
              
              <ul className="space-y-6">
                {project.clientName && (
                  <li className="flex gap-4">
                    <User className="text-primary shrink-0" />
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">{t("العميل", "Client")}</div>
                      <div className="font-bold">{project.clientName}</div>
                    </div>
                  </li>
                )}
                
                <li className="flex gap-4">
                  <Tag className="text-primary shrink-0" />
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">{t("الخدمة", "Service")}</div>
                    <div className="font-bold">{project.category}</div>
                  </div>
                </li>

                {project.duration && (
                  <li className="flex gap-4">
                    <Calendar className="text-primary shrink-0" />
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">{t("المدة", "Duration")}</div>
                      <div className="font-bold">{project.duration}</div>
                    </div>
                  </li>
                )}

                {project.technologies && project.technologies.length > 0 && (
                  <li className="flex gap-4">
                    <Layers className="text-primary shrink-0" />
                    <div>
                      <div className="text-sm text-muted-foreground mb-2">{t("التقنيات المستخدمة", "Technologies")}</div>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map(tech => (
                          <span key={tech} className="px-3 py-1 bg-muted rounded-full text-xs font-medium">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </li>
                )}
              </ul>
              
              <div className="mt-10">
                <Link href="/contact" className="block w-full text-center px-6 py-4 bg-gradient-brand text-primary-foreground rounded-full font-bold hover:opacity-90 transition-opacity">
                  {t("ابدأ مشروع مشابه", "Start Similar Project")}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}