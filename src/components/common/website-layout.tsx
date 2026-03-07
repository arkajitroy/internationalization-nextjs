"use client";

import { useState } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import ThemeToggle from "./theme-toggle";
import LanguageToggle from "./language-toggle";

interface SiteLayoutProps {
  children: React.ReactNode;
}

export default function SiteLayout({ children }: SiteLayoutProps) {
  const pathname = usePathname();
  const navigationsTranslate = useTranslations("Navigations");
  const footerTranslate = useTranslations("Footer");

  const [mobileOpen, setMobileOpen] = useState(false);

  const getNavClass = (path: string) =>
    `text-sm tracking-wide transition-colors hover:text-primary ${
      pathname === path ? "underline decoration-emerald-500 decoration-2 underline-offset-4" : "text-muted-foreground"
    }`;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b">
        <div className="container mx-auto flex items-center justify-between h-16 px-6">
          <Link
            href="/"
            className="font-display text-lg font-semibold tracking-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            sustain<span className="text-primary">.</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className={getNavClass("/")}>
              {navigationsTranslate("home")}
            </Link>

            <Link href="/about" className={getNavClass("/about")}>
              {navigationsTranslate("about")}
            </Link>

            <Link href="/campaign" className={getNavClass("/campaign")}>
              {navigationsTranslate("campaign")}
            </Link>

            <Link href="/contact" className={getNavClass("/contact")}>
              {navigationsTranslate("contact")}
            </Link>
          </nav>

          <div className="flex items-center gap-1">
            <ThemeToggle />
            <LanguageToggle />

            <button
              className="md:hidden p-2 text-foreground"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        {mobileOpen && (
          <nav className="md:hidden border-t bg-background px-6 py-4 flex flex-col gap-4">
            <Link href="/" onClick={() => setMobileOpen(false)} className={getNavClass("/")}>
              {navigationsTranslate("home")}
            </Link>

            <Link href="/about" onClick={() => setMobileOpen(false)} className={getNavClass("/about")}>
              {navigationsTranslate("about")}
            </Link>

            <Link href="/campaign" onClick={() => setMobileOpen(false)} className={getNavClass("/campaign")}>
              {navigationsTranslate("campaign")}
            </Link>

            <Link href="/contact" onClick={() => setMobileOpen(false)} className={getNavClass("/contact")}>
              {navigationsTranslate("contact")}
            </Link>
          </nav>
        )}
      </header>

      {/* Main */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="border-t py-12 px-6">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p style={{ fontFamily: "var(--font-display)" }} className="italic">
            {footerTranslate("tagline")}
          </p>

          <p>
            © {new Date().getFullYear()} sustain. {footerTranslate("rights")}
          </p>
        </div>
      </footer>
    </div>
  );
}
