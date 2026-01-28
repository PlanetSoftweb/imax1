import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { useLanguage } from "@/hooks/use-language";
import { PlayCircle, ShieldCheck, Zap, HeartPulse } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Demo() {
  const { t, language } = useLanguage();

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=2000" 
            alt="Product Demo" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-3xl mx-auto"
          >
            <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 tracking-tighter">
              {t("demo.hero.title")}
            </h1>
            <p className="text-xl text-slate-300 font-medium mb-10">
              {t("demo.hero.subtitle")}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button className="h-16 px-10 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl text-xl font-bold shadow-xl shadow-indigo-500/20">
                <PlayCircle className="mr-3 h-6 w-6" /> {t("demo.cta.video")}
              </Button>
              <Link href="/contact">
                <Button variant="outline" className="h-16 px-10 border-white/20 text-white hover:bg-white/10 rounded-2xl text-xl font-bold backdrop-blur-sm">
                  {t("demo.cta.live")}
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-24">
        <div className="grid lg:grid-cols-3 gap-12">
          {[
            { 
              icon: <Zap className="h-8 w-8 text-yellow-500" />, 
              title: "Rapid Deployment", 
              text: "Get up and running in days, not months, with our pre-configured medical templates." 
            },
            { 
              icon: <ShieldCheck className="h-8 w-8 text-green-500" />, 
              title: "Data Security", 
              text: "HIPAA-compliant infrastructure with end-to-end encryption for all patient data." 
            },
            { 
              icon: <HeartPulse className="h-8 w-8 text-red-500" />, 
              title: "Patient Focus", 
              text: "Intuitive workflows designed to keep medical staff focused on patient care." 
            }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-10 bg-slate-50 rounded-[3rem] border border-slate-100"
            >
              <div className="mb-6">{item.icon}</div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{item.title}</h3>
              <p className="text-slate-600 text-lg leading-relaxed">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
