import { useLanguage } from "@/hooks/use-language";
import { ShieldCheck, Award, Mail, Phone, MapPin, Globe } from "lucide-react";
import { Link } from "wouter";

export function Footer() {
  const { t } = useLanguage();
  
  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-10 border-t border-slate-800">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Section */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2 group cursor-pointer">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-500/20">
                IM
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-xl leading-none tracking-tight text-white">
                  IMAX
                </span>
                <span className="text-xs font-medium text-indigo-400 tracking-wider uppercase">Healthcare</span>
              </div>
            </Link>
            <p className="text-slate-400 leading-relaxed max-w-xs">
              Delivering excellence in healthcare management and patient services. Trusted by thousands of providers worldwide.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link href="/" className="hover:text-indigo-400 transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-indigo-400 transition-colors">About Us</Link></li>
              <li><Link href="/services" className="hover:text-indigo-400 transition-colors">Services</Link></li>
              <li><Link href="/contact" className="hover:text-indigo-400 transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-indigo-500" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-indigo-500" />
                <span>contact@imaxhealth.com</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-indigo-500 mt-1" />
                <span>123 Healthcare Blvd,<br />Innovation District, TX</span>
              </li>
            </ul>
          </div>

          {/* Certifications */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Certifications</h4>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 bg-white/5 p-4 rounded-2xl border border-white/10 hover:border-indigo-500/50 transition-colors">
                <ShieldCheck className="text-green-400 h-6 w-6" />
                <div className="flex flex-col">
                  <span className="font-bold text-white text-sm">HIPAA</span>
                  <span className="text-xs text-slate-400">Certified Compliant</span>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-white/5 p-4 rounded-2xl border border-white/10 hover:border-indigo-500/50 transition-colors">
                <Award className="text-yellow-400 h-6 w-6" />
                <div className="flex flex-col">
                  <span className="font-bold text-white text-sm">HFMA</span>
                  <span className="text-xs text-slate-400">Member Organization</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-slate-500">
          <p>© 2026 IMAX Healthcare LLC. All rights reserved.</p>
          <p className="flex items-center gap-1.5 group">
            Designed by 
            <span className="text-indigo-400 font-bold hover:text-indigo-300 transition-colors cursor-pointer">Planet Softweb</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
