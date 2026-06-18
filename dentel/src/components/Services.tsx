import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  SERVICES_DATA, 
  Service 
} from "../types";
import { 
  Sparkles, 
  ShieldCheck, 
  Maximize2, 
  Sun, 
  Clock, 
  HeartPulse, 
  Activity, 
  Smile,
  X,
  CreditCard,
  Calendar,
  Hourglass,
  CheckCircle,
  ChevronRight
} from "lucide-react";

interface ServicesProps {
  onOpenBooking: () => void;
}

export default function Services({ onOpenBooking }: ServicesProps) {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [activeTab, setActiveTab] = useState<"all" | "premium" | "general">("all");

  const getServiceImg = (id: string): string => {
    switch (id) {
      case "cosmetic": return "/images/perfect_smile_1781678041688.jpg";
      case "invisalign": return "/images/clear_aligner_smile_1781681237196.jpg";
      case "implants": return "/images/clinic_surgery_interior_1781681199638.jpg";
      default: return "/images/luxury_dental_clinic_1781678013597.jpg";
    }
  };

  // Dynamic Icon Renderer
  const renderServiceIcon = (name: string, className = "text-primary") => {
    switch (name) {
      case "Sparkles": return <Sparkles className={className} size={22} />;
      case "ShieldCheck": return <ShieldCheck className={className} size={22} />;
      case "Maximize2": return <Maximize2 className={className} size={22} />;
      case "Sun": return <Sun className={className} size={22} />;
      case "Clock": return <Clock className={className} size={22} />;
      case "HeartPulse": return <HeartPulse className={className} size={22} />;
      case "Activity": return <Activity className={className} size={22} />;
      case "Smile": return <Smile className={className} size={22} />;
      default: return <Sparkles className={className} size={22} />;
    }
  };

  const filteredServices = SERVICES_DATA.filter((service) => {
    if (activeTab === "all") return true;
    if (activeTab === "premium") return service.isPremium;
    if (activeTab === "general") return !service.isPremium;
    return true;
  });

  return (
    <section id="services" className="py-20 bg-secondary/40 relative overflow-hidden">
      
      {/* BACKGROUND GRAPHICS */}
      <div className="absolute top-[30%] right-[5%] w-[30%] h-[30%] rounded-full bg-accent/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[5%] w-[35%] h-[35%] rounded-full bg-luxury/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* HEADER SECTION */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="text-left space-y-3 max-w-xl">
            <span className="text-[10px] text-luxury tracking-[0.25em] font-mono font-bold uppercase block">
              CLINICAL TREATMENT PORTFOLIO
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif text-primary tracking-tight leading-tight">
              Bespoke Therapies & Modern Laser Dentistry
            </h2>
            <p className="text-xs sm:text-sm text-dark/70 font-light leading-relaxed">
              We leverage premium European ceramists and computer-controlled placement to secure long-term clinical safety. Select a practice below to inspect clinical guides.
            </p>
          </div>

          {/* TAB BAR FOR EASY SCREENING */}
          <div className="flex bg-cream/75 p-1 rounded-full border border-primary/5 self-start">
            {[
              { id: "all", label: "All Treatments" },
              { id: "premium", label: "Cosmetic & Implants" },
              { id: "general", label: "General & Prevent" }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 text-xs font-semibold rounded-full tracking-wide transition-all duration-300 pointer-events-auto cursor-pointer ${
                  activeTab === tab.id
                    ? "bg-primary text-cream shadow-md"
                    : "text-dark/60 hover:text-primary hover:bg-primary/5"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* SERVICES GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, idx) => (
              <motion.div
                layout
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                whileHover={{ y: -6 }}
                onClick={() => setSelectedService(service)}
                className="group bg-cream p-6 rounded-2xl border border-primary/5 shadow-sm hover:shadow-xl hover:border-luxury/30 transition-all duration-300 pointer-events-auto cursor-pointer flex flex-col justify-between h-full relative overflow-hidden"
              >
                {/* Premium gold indicator brand element */}
                {service.isPremium && (
                  <div className="absolute top-0 right-0 h-24 w-24 overflow-hidden pointer-events-none">
                    <div className="bg-luxury text-primary text-[8px] font-bold uppercase tracking-widest text-center py-1 absolute top-4 -right-8 w-24 rotate-45 border-b border-primary/20 shadow-sm font-mono">
                      Dental Care Gold
                    </div>
                  </div>
                )}

                <div className="space-y-4 flex-1">
                  {/* Container for luxury icon */}
                  <div className="h-12 w-12 rounded-xl bg-primary/5 group-hover:bg-primary group-hover:text-cream flex items-center justify-center transition-all duration-300">
                    {renderServiceIcon(service.iconName, "text-primary group-hover:text-cream transition-colors duration-300")}
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-md font-serif font-bold text-primary group-hover:text-luxury transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="text-[11px] text-dark/60 font-mono tracking-wide uppercase">
                      {service.seoTag}
                    </p>
                    <p className="text-xs text-dark/75 font-light leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="pt-6 border-t border-primary/5 mt-6 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-dark/40 uppercase block font-mono">Investment Start</span>
                    <span className="text-xs font-bold text-primary">{service.priceStart}</span>
                  </div>
                  <div className="text-accent group-hover:translate-x-1.5 transition-transform duration-300 flex items-center gap-1.5 text-xs font-semibold">
                    <span>Clinical Guide</span>
                    <ChevronRight size={14} />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>

      {/* DETAILED TREATMENT DIALOG MODAL */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-dark/60 backdrop-blur-md"
            onClick={() => setSelectedService(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="bg-cream w-full max-w-2xl max-h-[90vh] rounded-3xl overflow-hidden shadow-2xl relative border border-white/40 flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Premium Top Bar banner */}
              <div className="bg-primary p-5 sm:p-6 text-cream relative shrink-0">
                <button
                  onClick={() => setSelectedService(null)}
                  className="absolute top-4 right-4 text-cream/70 hover:text-cream bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors duration-200 pointer-events-auto cursor-pointer"
                  id="service-modal-close-btn"
                >
                  <X size={16} />
                </button>

                <div className="flex items-center gap-4 pr-8">
                  <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-xl bg-white/10 flex items-center justify-center border border-white/20 shrink-0">
                    {renderServiceIcon(selectedService.iconName, "text-luxury")}
                  </div>
                  <div className="min-w-0">
                    <span className="text-[9px] sm:text-[10px] text-luxury uppercase font-mono tracking-widest font-bold block">Clinical Information Sheet</span>
                    <h4 className="text-base sm:text-2xl font-serif text-cream truncate">{selectedService.title}</h4>
                  </div>
                </div>
              </div>

              {/* Custom Premium Illustration Banner */}
              <div className="relative w-full h-28 sm:h-48 overflow-hidden shrink-0 border-b border-primary/10 select-none">
                <img
                  src={getServiceImg(selectedService.id)}
                  alt={selectedService.title}
                  className="w-full h-full object-cover pointer-events-none"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-cream/95 via-transparent to-black/20 pointer-events-none" />
                <div className="absolute bottom-3 right-4 bg-primary/80 backdrop-blur-md text-white rounded-full py-1 px-3 text-[9px] font-mono font-bold tracking-wider uppercase border border-white/10">
                  Dental Care Dublin Clinical Archive
                </div>
              </div>

              {/* Modal Core Content - Scrollable Content Body */}
              <div className="p-5 sm:p-8 space-y-6 overflow-y-auto flex-1">
                
                <div className="space-y-2">
                  <p className="text-[10px] sm:text-[11px] uppercase tracking-wider text-accent font-mono font-bold">SEO/HSE Index Reference: {selectedService.seoTag}</p>
                  <p className="text-xs sm:text-sm text-dark/80 leading-relaxed font-light">
                    {selectedService.fullDescription}
                  </p>
                </div>

                {/* Logistics breakdown */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-secondary p-4 rounded-xl border border-primary/5">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/5 text-primary">
                      <CreditCard size={15} className="text-accent" />
                    </div>
                    <div>
                      <span className="text-[10px] text-dark/40 uppercase block font-mono">Dublin Pricing Index</span>
                      <span className="text-xs font-semibold text-primary">From {selectedService.priceStart} <span className="font-light text-dark/50">(MED2 claimable)</span></span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/5 text-primary">
                      <Hourglass size={15} className="text-accent" />
                    </div>
                    <div>
                      <span className="text-[10px] text-dark/40 uppercase block font-mono">Average clinical Duration</span>
                      <span className="text-xs font-semibold text-primary">{selectedService.duration}</span>
                    </div>
                  </div>
                </div>

                {/* Treatment core benefits */}
                <div className="space-y-3">
                  <h5 className="text-[10px] sm:text-xs font-mono tracking-wider text-primary uppercase font-bold">Primary Patient Benefits & Standards</h5>
                  <div className="space-y-2.5">
                    {selectedService.benefits.map((benefit, i) => (
                      <div key={i} className="flex gap-2.5 items-start">
                        <CheckCircle size={14} className="text-luxury mt-0.5 shrink-0" />
                        <span className="text-xs text-dark/75 font-light leading-relaxed">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Modal footer CTA */}
              <div className="bg-secondary/60 p-5 sm:p-6 border-t border-primary/5 flex flex-col sm:flex-row items-center justify-between gap-4 shrink-0">
                <span className="text-[10px] text-dark/40 font-semibold tracking-wide flex items-center gap-1">
                  <ShieldCheck size={12} className="text-accent" />
                  <span>Transparent itemized clinicians pricing guarantee</span>
                </span>
                
                <div className="flex gap-3 w-full sm:w-auto">
                  <button
                    onClick={() => setSelectedService(null)}
                    className="flex-1 sm:flex-initial text-xs text-dark/60 hover:text-primary font-semibold px-5 py-3 rounded-full hover:bg-primary/5 transition-colors duration-200 cursor-pointer pointer-events-auto"
                  >
                    Close Sheet
                  </button>
                  <button
                    onClick={() => {
                      setSelectedService(null);
                      onOpenBooking();
                    }}
                    className="flex-1 sm:flex-initial flex items-center justify-center gap-2 bg-primary hover:bg-primary/95 text-cream text-xs font-semibold px-5 py-3 rounded-full shadow-md hover:scale-[1.02] cursor-pointer pointer-events-auto transition-all"
                    id="service-modal-book-btn"
                  >
                    <Calendar size={13} className="text-luxury" />
                    <span>Inquire / Book Now</span>
                  </button>
                </div>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
