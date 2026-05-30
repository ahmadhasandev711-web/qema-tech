import { useLanguage } from "@/lib/i18n";
import { useListBlogPosts, useListBlogCategories } from "@workspace/api-client-react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { format } from "date-fns";
import { useState } from "react";

export function Blog() {
  const { t, lang } = useLanguage();
  const [activeCategoryId, setActiveCategoryId] = useState<number | undefined>(undefined);
  const [page, setPage] = useState(1);

  const { data: categories } = useListBlogCategories();
  const { data: blogData, isLoading } = useListBlogPosts({ 
    categoryId: activeCategoryId,
    page,
    limit: 9
  });

  return (
    <div className="min-h-screen bg-background pt-12 pb-24">
      <div className="container px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">{t("المدونة", "Blog")}</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t("أحدث المقالات والأخبار في عالم التسويق الرقمي وتطوير الأعمال.", "Latest articles and news in the world of digital marketing and business development.")}
          </p>
        </motion.div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-2 mb-16">
          <button
            onClick={() => { setActiveCategoryId(undefined); setPage(1); }}
            className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
              activeCategoryId === undefined 
                ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25" 
                : "bg-card text-muted-foreground hover:bg-muted"
            }`}
          >
            {t("الكل", "All")}
          </button>
          {categories?.map((cat) => (
            <button
              key={cat.id}
              onClick={() => { setActiveCategoryId(cat.id); setPage(1); }}
              className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
                activeCategoryId === cat.id 
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25" 
                  : "bg-card text-muted-foreground hover:bg-muted"
              }`}
            >
              {lang === "ar" ? cat.nameAr : cat.nameEn}
            </button>
          ))}
        </div>

        {/* Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="aspect-square rounded-2xl bg-card animate-pulse"></div>
            ))}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogData?.posts.map((post, index) => (
                <motion.article 
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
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
              
              {blogData?.posts.length === 0 && (
                <div className="col-span-full py-20 text-center text-muted-foreground">
                  {t("لا توجد مقالات.", "No articles found.")}
                </div>
              )}
            </div>
            
            {/* Pagination */}
            {blogData && blogData.total > blogData.limit && (
              <div className="flex justify-center mt-16 gap-2">
                <button 
                  disabled={page === 1}
                  onClick={() => setPage(p => p - 1)}
                  className="px-4 py-2 bg-card rounded-md disabled:opacity-50"
                >
                  {t("السابق", "Previous")}
                </button>
                <span className="px-4 py-2 text-muted-foreground">
                  {page} / {Math.ceil(blogData.total / blogData.limit)}
                </span>
                <button 
                  disabled={page >= Math.ceil(blogData.total / blogData.limit)}
                  onClick={() => setPage(p => p + 1)}
                  className="px-4 py-2 bg-card rounded-md disabled:opacity-50"
                >
                  {t("التالي", "Next")}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}