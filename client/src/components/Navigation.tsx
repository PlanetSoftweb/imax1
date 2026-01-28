import { Link, useLocation } from "wouter";
import { useLanguage } from "@/hooks/use-language";
import { Button } from "@/components/ui/liquid-glass-button";
import { cn } from "@/lib/utils";
import { Menu, Globe, Equal, X } from "lucide-react";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Navigation() {
  const { language, setLanguage, t } = useLanguage();
  const [location] = useLocation();
  const [menuState, setMenuState] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (menuState) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [menuState]);

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'es' : 'en');
    setMenuState(false);
  };
  
  const navItems = [
    { href: "/", label: t("nav.home") },
    { href: "/about", label: t("nav.about") },
    { href: "/services", label: t("nav.services") },
    { href: "/contact", label: t("nav.contact") },
  ];

  const NavLogo = ({ className }: { className?: string }) => (
    <Link href="/" className={cn("flex items-center gap-2 group cursor-pointer", className)}>
      <div className={cn(
        "h-10 w-10 rounded-xl flex items-center justify-center font-bold text-xl transition-all duration-300",
        !isScrolled && isDarkHeroPage 
          ? "bg-white text-indigo-600 shadow-none" 
          : "bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-none"
      )}>
        IM
      </div>
      <div className="flex flex-col">
        <span className={cn(
          "font-display font-bold text-xl leading-none tracking-tight transition-colors duration-300",
          !isScrolled && isDarkHeroPage ? "text-white" : "text-slate-900"
        )}>
          IMAX
        </span>
        <span className={cn(
          "text-xs font-medium tracking-wider uppercase transition-colors duration-300",
          !isScrolled && isDarkHeroPage ? "text-indigo-200" : "text-indigo-600"
        )}>Healthcare</span>
      </div>
    </Link>
  );

  const isDarkHeroPage = location === "/about" || location === "/services" || location === "/contact";

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <nav className={cn(
        "w-full transition-all duration-300 px-4 py-4",
        isScrolled 
          ? "bg-white/90 backdrop-blur-md shadow-sm border-b" 
          : (isDarkHeroPage ? "bg-transparent" : "bg-transparent")
      )}>
        <div className="container mx-auto flex items-center justify-between">
          <NavLogo className={cn(
            "transition-colors duration-300",
            !isScrolled && isDarkHeroPage ? "text-white" : "text-slate-900"
          )} />

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            <ul className="flex gap-8">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "text-sm font-semibold transition-colors",
                      !isScrolled && isDarkHeroPage 
                        ? (location === item.href ? "text-white" : "text-indigo-100 hover:text-white")
                        : (location === item.href ? "text-indigo-600" : "text-slate-600 hover:text-indigo-600")
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className={cn(
              "h-6 w-px mx-2 transition-colors",
              !isScrolled && isDarkHeroPage ? "bg-white/20" : "bg-slate-200"
            )} />
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={toggleLanguage}
              className={cn(
                "gap-2 font-bold transition-colors",
                !isScrolled && isDarkHeroPage 
                  ? "text-white hover:bg-white/10" 
                  : "text-slate-600 hover:text-indigo-600"
              )}
            >
              <Globe className="h-4 w-4" />
              {language === 'en' ? 'ES' : 'EN'}
            </Button>
            <Link href="/demo">
              <Button size="sm" className="bg-indigo-600 text-white hover:bg-indigo-700 rounded-full px-6 font-bold shadow-lg shadow-indigo-500/20">
                {t("nav.demo")}
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMenuState(!menuState)}
            className={cn(
              "lg:hidden p-2 z-[60] transition-colors",
              menuState 
                ? "text-slate-900" 
                : (!isScrolled && isDarkHeroPage ? "text-white" : "text-slate-900")
            )}
          >
            {menuState ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Simple Mobile Menu Overlay */}
      <AnimatePresence>
        {menuState && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-white lg:hidden"
          >
            <div className="flex flex-col h-full pt-24 px-6 pb-8">
              <div className="flex flex-col gap-4">
                {navItems.map((item) => (
                  <Link 
                    key={item.href} 
                    href={item.href}
                    className={cn(
                      "text-3xl font-bold py-4 border-b border-slate-50",
                      location === item.href ? "text-indigo-600" : "text-slate-900"
                    )}
                    onClick={() => setMenuState(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              <div className="mt-auto space-y-6">
                <Button 
                  variant="outline" 
                  onClick={toggleLanguage} 
                  className="w-full h-14 rounded-2xl font-bold gap-2 text-lg"
                >
                  <Globe className="h-5 w-5" />
                  {language === 'en' ? 'Switch to Spanish' : 'Cambiar a Inglés'}
                </Button>
                <Link href="/demo" onClick={() => setMenuState(false)}>
                  <Button className="w-full bg-indigo-600 text-white h-16 rounded-2xl font-bold text-xl shadow-lg">
                    {t("nav.demo")}
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
