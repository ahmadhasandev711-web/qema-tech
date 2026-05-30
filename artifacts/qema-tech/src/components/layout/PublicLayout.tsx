import { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { LanguageProvider } from "@/lib/i18n";

export function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <LanguageProvider>
      <div className="min-h-[100dvh] flex flex-col bg-background text-foreground font-sans selection:bg-primary/30 selection:text-primary">
        <Navbar />
        <main className="flex-1 pt-20">
          {children}
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}