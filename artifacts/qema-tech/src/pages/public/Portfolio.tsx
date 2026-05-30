import { useLanguage } from "@/lib/i18n";
import { useListProjects } from "@workspace/api-client-react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

export function Portfolio() {
  const { t, lang, isRtl } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<string>("All");
  
  const { data: projects, isLoading } = useListProjects({ 
    category: activeCategory !== "All" ? activeCategory : undefined 
  });

  const categories = [
    { id: "All", labelAr: "الكل", labelEn: "All" },
    { id: "Web", labelAr: "مواقع", labelEn: "Web" },
    { id: "E-Commerce", labelAr: "متاجر", labelEn: "E-Commerce" },
    { id: "Marketing", labelAr: "تسويق", labelEn: "Marketing" },
    { id: "Design", labelAr: "تصميم", labelEn: "Design" },
    { id: "Systems", labelAr: "أنظمة", labelEn: "Systems" },
  ];

  return (
    <div className="min-h-screen bg-background pt-12 pb-24">
      <div className="container px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">{t("أعمالنا", "Our Portfolio")}</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t("اكتشف كيف ساعدنا عملائنا على تحقيق أهدافهم الرقمية بنجاح.", "Discover how we helped our clients successfully achieve their digital goals.")}
          </p>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-16">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
                activeCategory === cat.id 
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25" 
                  : "bg-card text-muted-foreground hover:bg-muted"
              }`}
            >
              {lang === "ar" ? cat.labelAr : cat.labelEn}
            </button>
          ))}
        </div>

        {/* Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="aspect-[4/3] rounded-2xl bg-card animate-pulse"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects?.map((project, index) => (
              <motion.div 
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                className="group relative overflow-hidden rounded-2xl aspect-[4/3] glass-card"
              >
                <img 
                  src={project.coverImage || "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800"} 
                  alt={lang === "ar" ? project.titleAr : project.titleEn}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-90"></div>
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <div className="translate-y-8 group-hover:translate-y-0 transition-transform duration-300 flex flex-col">
                    <span className="px-3 py-1 bg-primary/20 text-primary border border-primary/30 rounded-full text-xs font-bold w-fit mb-3">
                      {project.category}
                    </span>
                    <h3 className="text-xl font-bold text-foreground mb-4">{lang === "ar" ? project.titleAr : project.titleEn}</h3>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies?.slice(0, 3).map(tech => (
                        <span key={tech} className="text-xs bg-muted/50 px-2 py-1 rounded text-muted-foreground">{tech}</span>
                      ))}
                    </div>

                    <Link href={`/portfolio/${project.slug}`} className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-2 text-primary font-bold">
                      {t("عرض التفاصيل", "View Details")} {isRtl ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
            
            {projects?.length === 0 && (
              <div className="col-span-full py-20 text-center text-muted-foreground">
                {t("لا توجد مشاريع في هذا القسم حالياً.", "No projects found in this category.")}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}