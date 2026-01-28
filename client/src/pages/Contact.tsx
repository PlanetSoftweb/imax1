import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCreateContact } from "@/hooks/use-contact";
import { insertContactRequestSchema, type InsertContactRequest } from "@shared/schema";
import { useLanguage } from "@/hooks/use-language";
import { motion } from "framer-motion";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Contact() {
  const { t, language } = useLanguage();
  const { mutate, isPending } = useCreateContact();

  const form = useForm<InsertContactRequest>({
    resolver: zodResolver(insertContactRequestSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
      type: "contact"
    }
  });

  function onSubmit(data: InsertContactRequest) {
    mutate(data, {
      onSuccess: () => form.reset()
    });
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center overflow-hidden bg-indigo-600">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=2000" 
            alt="Get in Touch" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-indigo-600/50 to-indigo-900" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-bold text-white mb-6 tracking-tighter"
          >
            {t("contact.hero.title")}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-indigo-100 max-w-2xl mx-auto font-medium"
          >
            {t("contact.hero.subtitle")}
          </motion.p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-24">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid lg:grid-cols-2 gap-20"
        >
          {/* Contact Info & Map */}
          <div className="space-y-12">
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-slate-900 tracking-tight">{t("contact.help.title")}</h2>
              <p className="text-slate-600 text-lg leading-relaxed">
                {t("contact.help.text")}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-10">
              <ContactInfoItem 
                icon={<Phone className="h-7 w-7 text-indigo-600" />}
                title="Phone"
                content="+1 (555) 123-4567"
              />
              <ContactInfoItem 
                icon={<Mail className="h-7 w-7 text-violet-600" />}
                title="Email"
                content="contact@imaxhealth.com"
              />
              <ContactInfoItem 
                icon={<MapPin className="h-7 w-7 text-blue-600" />}
                title="Location"
                content="123 Healthcare Blvd, TX"
              />
              <ContactInfoItem 
                icon={<Clock className="h-7 w-7 text-orange-600" />}
                title="Hours"
                content="Mon-Fri: 8am - 6pm"
              />
            </div>

            {/* Map Placeholder */}
            <div className="relative h-80 w-full bg-slate-100 rounded-[2.5rem] overflow-hidden border border-slate-200 shadow-lg group cursor-pointer">
               <img 
                 src="https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?auto=format&fit=crop&q=80&w=1000"
                 alt="Location Map"
                 className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
               />
               <div className="absolute inset-0 flex items-center justify-center bg-black/5 hover:bg-transparent transition-colors">
                 <Button className="shadow-2xl bg-white text-slate-900 hover:bg-indigo-600 hover:text-white rounded-2xl h-14 px-8 font-bold">
                   Open in Maps
                 </Button>
               </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-10 md:p-16 rounded-[3rem] shadow-2xl border border-slate-50 relative">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-50 rounded-full blur-3xl -z-10" />
            <div className="space-y-8">
              <div className="space-y-2">
                <label className="text-slate-900 font-bold text-lg">{t("contact.name")}</label>
                <input placeholder="Your full name" className="w-full bg-slate-50 border-transparent h-14 rounded-2xl px-6 focus:ring-2 focus:ring-indigo-500 outline-none font-medium transition-all" />
              </div>

              <div className="space-y-2">
                <label className="text-slate-900 font-bold text-lg">{t("contact.email")}</label>
                <input placeholder="name@example.com" className="w-full bg-slate-50 border-transparent h-14 rounded-2xl px-6 focus:ring-2 focus:ring-indigo-500 outline-none font-medium transition-all" />
              </div>

              <div className="space-y-2">
                <label className="text-slate-900 font-bold text-lg">{t("contact.message")}</label>
                <textarea 
                  placeholder="Tell us how we can help you..." 
                  className="w-full bg-slate-50 border-transparent min-h-[180px] rounded-2xl p-6 focus:ring-2 focus:ring-indigo-500 outline-none font-medium transition-all resize-none" 
                />
              </div>

              <Button 
                onClick={() => alert("Demo mode: Message sent successfully!")}
                className="w-full h-16 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xl rounded-2xl shadow-xl shadow-indigo-100 transition-all active:scale-[0.98]"
              >
                {t("contact.submit")} (Demo)
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function ContactInfoItem({ icon, title, content }: any) {
  return (
    <div className="flex items-start gap-4">
      <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
        {icon}
      </div>
      <div>
        <h4 className="font-bold text-slate-900">{title}</h4>
        <p className="text-slate-600">{content}</p>
      </div>
    </div>
  );
}
