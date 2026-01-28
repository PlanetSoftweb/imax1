import { motion } from "framer-motion";
import { useLanguage } from "@/hooks/use-language";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Activity, Users, Shield, HeartPulse } from "lucide-react";

export default function Home() {
  const { t, language } = useLanguage();

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-32 pb-12 overflow-hidden bg-white">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=2000"
            alt="Modern Hospital Background"
            className="w-full h-full object-cover opacity-[0.03]"
          />
        </div>

        <div className="container mx-auto px-4 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            variants={container}
            initial="hidden"
            animate="show"
            className="space-y-10"
          >
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-8xl md:text-9xl font-display font-bold text-indigo-600/90 leading-none tracking-tighter"
              >
                {t("hero.greeting")}
              </motion.div>
              
              <motion.h1 variants={item} className="text-6xl md:text-7xl font-bold text-slate-900 leading-[1.05] tracking-tight">
                {t("hero.title")}
              </motion.h1>
            </div>
            
            <motion.p variants={item} className="text-2xl text-slate-600 md:w-11/12 leading-relaxed font-medium">
              {t("hero.subtitle")}
            </motion.p>
            
            <motion.div variants={item} className="flex flex-col sm:flex-row gap-6 pt-6">
              <Link href="/services">
                <Button size="lg" className="rounded-full bg-indigo-600 hover:bg-indigo-700 text-white px-12 h-16 text-xl shadow-2xl shadow-indigo-100 hover:shadow-indigo-200 transition-all w-full sm:w-auto font-bold">
                  {t("hero.cta")} <ArrowRight className="ml-2 h-6 w-6" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="rounded-full border-slate-200 hover:bg-slate-50 text-slate-700 px-12 h-16 text-xl w-full sm:w-auto font-bold border-2">
                  {t("hero.contact")}
                </Button>
              </Link>
            </motion.div>

            <motion.div variants={item} className="grid grid-cols-2 gap-16 pt-16 border-t border-slate-100">
              <div className="space-y-2">
                <p className="text-5xl font-bold text-indigo-600 tracking-tighter">10k+</p>
                <p className="text-lg text-slate-500 font-bold uppercase tracking-wider">{t("hero.stats.patients")}</p>
              </div>
              <div className="space-y-2">
                <p className="text-5xl font-bold text-violet-600 tracking-tighter">99%</p>
                <p className="text-lg text-slate-500 font-bold uppercase tracking-wider">{t("hero.stats.satisfaction")}</p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative hidden lg:block"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-violet-500/20 to-blue-500/20 rounded-3xl transform rotate-3 blur-2xl" />
            <img 
              src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=1280"
              alt="Medical Professional"
              className="relative rounded-3xl shadow-2xl border-4 border-white transform -rotate-2 hover:rotate-0 transition-transform duration-500 w-full h-[500px] object-cover"
            />
            
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="absolute -bottom-8 -left-8 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-4"
            >
              <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                <Shield className="h-6 w-6" />
              </div>
              <div>
                <p className="font-bold text-slate-900">Licensed</p>
                <p className="text-xs text-slate-500">Board Certified</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Detail Section */}
      <section className="py-20 bg-indigo-900 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-indigo-800/20 skew-x-12 transform translate-x-20" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-4 gap-12 text-center">
            <div className="space-y-2">
              <h3 className="text-4xl font-bold">15+</h3>
              <p className="text-indigo-200">{t("hero.stats.experience")}</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-4xl font-bold">50+</h3>
              <p className="text-indigo-200">{t("hero.stats.specialists")}</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-4xl font-bold">24/7</h3>
              <p className="text-indigo-200">{t("hero.stats.support")}</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-4xl font-bold">100%</h3>
              <p className="text-indigo-200">{t("hero.stats.digital")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview - Using colors from VIBGYOR */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold mb-4 text-slate-900">{t("services.title")}</h2>
            <div className="h-1 w-20 bg-gradient-to-r from-violet-500 to-indigo-500 mx-auto rounded-full" />
            <p className="mt-4 text-slate-600">Comprehensive healthcare solutions tailored to modern needs.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <ServiceCard 
              icon={<Activity />}
              title="Advanced Diagnostics"
              desc="State-of-the-art diagnostic equipment for accurate results."
              color="text-violet-600"
              bg="bg-violet-50"
              border="hover:border-violet-200"
            />
            <ServiceCard 
              icon={<HeartPulse />}
              title="Cardiology"
              desc="Expert heart care from preventative screening to surgery."
              color="text-red-500"
              bg="bg-red-50"
              border="hover:border-red-200"
            />
            <ServiceCard 
              icon={<Users />}
              title="Family Medicine"
              desc="Compassionate care for your entire family, all ages."
              color="text-blue-600"
              bg="bg-blue-50"
              border="hover:border-blue-200"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function ServiceCard({ icon, title, desc, color, bg, border }: any) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className={`p-8 rounded-2xl border border-slate-100 shadow-sm transition-all ${border} bg-white group cursor-pointer`}
    >
      <div className={`h-14 w-14 rounded-xl ${bg} ${color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
        {/* Clone element to add size prop safely */}
        <div className="h-7 w-7">{icon}</div>
      </div>
      <h3 className="text-xl font-bold mb-3 text-slate-900 group-hover:text-indigo-900 transition-colors">{title}</h3>
      <p className="text-slate-600 leading-relaxed">{desc}</p>
    </motion.div>
  );
}
