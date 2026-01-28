import { motion } from "framer-motion";
import { useLanguage } from "@/hooks/use-language";
import { 
  Stethoscope, 
  Brain, 
  Baby, 
  Eye, 
  Pill, 
  Dna,
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Services() {
  const { t, language } = useLanguage();

  const services = [
    {
      icon: <Stethoscope className="h-8 w-8" />,
      title: t("services.item.general.title"),
      desc: t("services.item.general.desc"),
      color: "text-blue-600",
      bg: "bg-blue-50"
    },
    {
      icon: <Brain className="h-8 w-8" />,
      title: t("services.item.neurology.title"),
      desc: t("services.item.neurology.desc"),
      color: "text-violet-600",
      bg: "bg-violet-50"
    },
    {
      icon: <Baby className="h-8 w-8" />,
      title: t("services.item.pediatrics.title"),
      desc: t("services.item.pediatrics.desc"),
      color: "text-green-600",
      bg: "bg-green-50"
    },
    {
      icon: <Eye className="h-8 w-8" />,
      title: "Ophthalmology",
      desc: "Advanced diagnostic and therapeutic eye care services.",
      color: "text-indigo-600",
      bg: "bg-indigo-50"
    },
    {
      icon: <Pill className="h-8 w-8" />,
      title: "Pharmacy",
      desc: "Convenient access to medications with expert pharmacological advice.",
      color: "text-orange-600",
      bg: "bg-orange-50"
    },
    {
      icon: <Dna className="h-8 w-8" />,
      title: "Genetics",
      desc: "Precision medicine through hereditary screening and counseling.",
      color: "text-red-600",
      bg: "bg-red-50"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1504813184591-01572f98c85f?auto=format&fit=crop&q=80&w=2000" 
            alt="Healthcare Services" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-transparent to-transparent" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="max-w-2xl"
          >
            <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 tracking-tighter">
              {t("services.hero.title")}
            </h1>
            <p className="text-xl text-slate-300 font-medium leading-relaxed">
              {t("services.hero.subtitle")}
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-24 bg-white">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100 hover:shadow-2xl hover:border-indigo-100 transition-all group cursor-pointer"
            >
              <div className={`w-20 h-20 rounded-3xl ${service.bg} ${service.color} flex items-center justify-center mb-8 group-hover:scale-110 transition-transform shadow-sm`}>
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4 text-slate-900 group-hover:text-indigo-600 transition-colors">{service.title}</h3>
              <p className="text-slate-500 mb-8 leading-relaxed text-lg">
                {service.desc}
              </p>
              <Link href="/contact">
                <Button className="w-full bg-slate-50 text-slate-900 hover:bg-indigo-600 hover:text-white rounded-2xl h-14 font-bold transition-all shadow-none">
                  {t("services.cta")}
                </Button>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
