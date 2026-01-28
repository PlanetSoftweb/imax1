import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'es';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<string, Record<Language, string>> = {
  // Navigation
  "nav.home": { en: "Home", es: "Inicio" },
  "nav.about": { en: "About", es: "Sobre Nosotros" },
  "nav.services": { en: "Services", es: "Servicios" },
  "nav.contact": { en: "Contact Us", es: "Contáctenos" },
  "nav.demo": { en: "Schedule a Demo", es: "Solicitar Demo" },
  
  // Hero
  "hero.greeting": { en: "Hello", es: "Hola" },
  "hero.title": { en: "Modern Healthcare Solutions", es: "Soluciones Modernas de Salud" },
  "hero.subtitle": { en: "Innovating for a better tomorrow with comprehensive care and advanced technology.", es: "Innovando para un mañana mejor con atención integral y tecnología avanzada." },
  "hero.cta": { en: "Explore Services", es: "Explorar Servicios" },
  "hero.contact": { en: "Contact Us", es: "Contáctenos" },
  "hero.stats.patients": { en: "Patients Cared For", es: "Pacientes Atendidos" },
  "hero.stats.satisfaction": { en: "Satisfaction Rate", es: "Tasa de Satisfacción" },
  "hero.stats.experience": { en: "Years Excellence", es: "Años de Excelencia" },
  "hero.stats.specialists": { en: "Specialists", es: "Especialistas" },
  "hero.stats.support": { en: "Patient Support", es: "Soporte al Paciente" },
  "hero.stats.digital": { en: "Digital Records", es: "Registros Digitales" },
  
  // About
  "about.hero.title": { en: "Our Story", es: "Nuestra Historia" },
  "about.hero.subtitle": { en: "Dedicated to bridging the gap between medical innovation and compassionate patient care since 2011.", es: "Dedicados a cerrar la brecha entre la innovación médica y la atención compasiva al paciente desde 2011." },
  "about.mission": { en: "Our Mission", es: "Nuestra Misión" },
  "about.mission.text": { en: "To provide world-class healthcare services accessible to everyone.", es: "Brindar servicios de salud de clase mundial accesibles para todos." },
  "about.feature.global": { en: "Global Reach", es: "Alcance Global" },
  "about.feature.global.text": { en: "Serving patients and providers across North America and beyond.", es: "Atendiendo a pacientes y proveedores en América del Norte y más allá." },
  "about.feature.expert": { en: "Expert Team", es: "Equipo Experto" },
  "about.feature.expert.text": { en: "Over 50+ specialized healthcare consultants and managers.", es: "Más de 50+ consultores y gerentes de salud especializados." },
  "about.feature.support": { en: "24/7 Support", es: "Soporte 24/7" },
  "about.feature.support.text": { en: "Round-the-clock assistance for critical healthcare operations.", es: "Asistencia las 24 horas para operaciones críticas de salud." },
  "about.feature.data": { en: "Data Driven", es: "Basado en Datos" },
  "about.feature.data.text": { en: "Utilizing advanced analytics to improve patient outcomes.", es: "Utilizando analítica avanzada para mejorar los resultados de los pacientes." },
  
  // Services
  "services.hero.title": { en: "Expert Care", es: "Cuidado Experto" },
  "services.hero.subtitle": { en: "Providing specialized medical solutions tailored to your unique healthcare needs.", es: "Brindando soluciones médicas especializadas adaptadas a sus necesidades únicas de salud." },
  "services.title": { en: "Our Expertise", es: "Nuestra Experiencia" },
  "services.cta": { en: "Request Consultation", es: "Solicitar Consulta" },
  "services.item.general.title": { en: "General Practice", es: "Medicina General" },
  "services.item.general.desc": { en: "Comprehensive health screenings and preventative care for all ages.", es: "Exámenes de salud integrales y atención preventiva para todas las edades." },
  "services.item.neurology.title": { en: "Neurology", es: "Neurología" },
  "services.item.neurology.desc": { en: "Expert management of complex neurological conditions and brain health.", es: "Gestión experta de condiciones neurológicas complejas y salud cerebral." },
  "services.item.pediatrics.title": { en: "Pediatrics", es: "Pediatría" },
  "services.item.pediatrics.desc": { en: "Specialized pediatric care focusing on growth and development.", es: "Atención pediátrica especializada centrada en el crecimiento y el desarrollo." },
  
  // Contact
  "contact.hero.title": { en: "Get in Touch", es: "Contáctenos" },
  "contact.hero.subtitle": { en: "Our dedicated team is here to provide the support and information you need.", es: "Nuestro equipo dedicado está aquí para brindar el apoyo y la información que necesita." },
  "contact.help.title": { en: "How can we help?", es: "¿Cómo podemos ayudar?" },
  "contact.help.text": { en: "Whether you're a potential patient, a provider, or interested in a demo, we're ready to start a conversation.", es: "Ya sea que sea un paciente potencial, un proveedor o esté interesado en una demostración, estamos listos para comenzar una conversación." },
  "contact.name": { en: "Full Name", es: "Nombre Completo" },
  "contact.email": { en: "Email Address", es: "Correo Electrónico" },
  "contact.message": { en: "Message", es: "Mensaje" },
  "contact.submit": { en: "Send Message", es: "Enviar Mensaje" },
  "contact.sending": { en: "Sending...", es: "Enviando..." },
  
  // Demo
  "demo.hero.title": { en: "Experience IMAX", es: "Experimente IMAX" },
  "demo.hero.subtitle": { en: "See how our intelligent management platform transforms healthcare delivery.", es: "Vea cómo nuestra plataforma de gestión inteligente transforma la prestación de servicios de salud." },
  "demo.cta.video": { en: "Watch Video", es: "Ver Video" },
  "demo.cta.live": { en: "Live Preview", es: "Vista Previa" },
  
  // Footer
  "footer.rights": { en: "All rights reserved.", es: "Todos los derechos reservados." },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
