import { useLanguage } from "@/lib/i18n";
import { useGetBlogPostBySlug } from "@workspace/api-client-react";
import { Link, useParams } from "wouter";
import { motion } from "framer-motion";
import { format } from "date-fns";
import { ArrowLeft, ArrowRight, User, Calendar, Clock } from "lucide-react";

export function Article() {
  const { slug } = useParams();
  const { t, lang, isRtl } = useLanguage();
  
  const { data: post, isLoading, error } = useGetBlogPostBySlug(slug || "");

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center"><div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div></div>;
  }

  if (error || !post) {
    return <div className="min-h-screen flex items-center justify-center text-xl">{t("المقال غير موجود", "Article not found")}</div>;
  }

  // Estimate read time (rough avg 200 words per min)
  const content = lang === "ar" ? post.contentAr : post.contentEn;
  const wordCount = content?.split(/\s+/).length || 0;
  const readTime = Math.max(1, Math.ceil(wordCount / 200));

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="container max-w-4xl mx-auto px-4 pt-12">
        <Link href="/blog" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-10 transition-colors">
          {isRtl ? <ArrowRight size={16} /> : <ArrowLeft size={16} />}
          {t("العودة للمدونة", "Back to Blog")}
        </Link>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          {post.category && (
            <span className="px-4 py-1.5 bg-primary/20 text-primary border border-primary/30 rounded-full text-sm font-bold mb-6 inline-block">
              {lang === "ar" ? post.category.nameAr : post.category.nameEn}
            </span>
          )}
          
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-8 leading-tight">
            {lang === "ar" ? post.titleAr : post.titleEn}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-muted-foreground mb-12 border-b border-border pb-8">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                <User size={18} />
              </div>
              <span className="font-medium">Qema Tech</span>
            </div>
            
            <div className="flex items-center gap-2">
              <Calendar size={18} />
              <span>{format(new Date(post.createdAt), 'MMMM d, yyyy')}</span>
            </div>
            
            <div className="flex items-center gap-2">
              <Clock size={18} />
              <span>{readTime} {t("دقائق قراءة", "min read")}</span>
            </div>
          </div>
        </motion.div>

        {post.coverImage && (
          <motion.img 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            src={post.coverImage} 
            alt=""
            className="w-full aspect-video object-cover rounded-3xl mb-16"
          />
        )}

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="prose prose-invert prose-lg max-w-none prose-headings:text-foreground prose-a:text-primary prose-a:no-underline hover:prose-a:underline"
          dangerouslySetInnerHTML={{ __html: content || "" }}
        />
        
        <div className="mt-16 pt-12 border-t border-border">
          <div className="glass-card p-8 rounded-3xl text-center">
            <h3 className="text-2xl font-bold mb-4">{t("هل اعجبك المقال؟", "Did you like this article?")}</h3>
            <p className="text-muted-foreground mb-6">
              {t("شارك المقال مع اصدقائك او تواصل معنا لمناقشة افكارك.", "Share the article with your friends or contact us to discuss your ideas.")}
            </p>
            <Link href="/contact" className="inline-block px-8 py-3 bg-gradient-brand text-primary-foreground rounded-full font-bold hover:opacity-90 transition-opacity">
              {t("تواصل معنا", "Contact Us")}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}