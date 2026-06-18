import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { TECH_HIGHLIGHTS } from "../types";
import { Focus, Eye, Layers, Zap, Info, ShieldCheck } from "lucide-react";

export default function Technology() {
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);

  const getIcon = (name: string, className = "text-luxury") => {
    switch (name) {
      case "Focus": return <Focus size={20} className={className} />;
      case "Eye": return <Eye size={20} className={className} />;
      case "Layers": return <Layers size={20} className={className} />;
      case "Zap": return <Zap size={20} className={className} />;
      default: return <Focus size={20} className={className} />;
    }
  };

  return (
    <section id="tech" className="py-20 bg-secondary/20 relative overflow-hidden">
      {/* Background Ambient grids */}
      <div className="absolute inset-0 bg-[radial-gradient(#0e3b43_1px,transparent_1px)] [background-size:16px_16px] opacity-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* SECTION HEADER BLOCK */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <span className="text-[10px] text-luxury tracking-[0.25em] font-mono font-bold uppercase block">
            HIGH-ACCURACY CLINICAL TECHNOLOGY
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif text-primary tracking-tight">
            Advanced Clinical Engineering
          </h2>
          <p className="text-xs sm:text-sm text-dark/70 font-light max-w-xl mx-auto leading-relaxed">
            We operate a completely paperless, digital facility integrated with surgical apparatus that substitute traditional physical pain variables with millimeter-perfect, clean computerized control.
          </p>
          <div className="w-12 h-[2px] bg-accent mx-auto"></div>
        </div>

        {/* SPLIT GRID FOR IMAGE AND CARDS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* LEFT COLUMN: GORGEOUS HIGH-RESOLUTION SURGERY / MICROSCOPIC PICTURE */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative rounded-3xl overflow-hidden aspect-[4/3] lg:aspect-[3/4] shadow-2xl border border-white/60 bg-[#0E3B43]/5 group"
            >
              <img
                src="/images/micro_dentistry_tech_1781681217507.jpg"
                alt="High-accuracy micro-dentistry clinical imaging"
                className="w-full h-full object-cover select-none pointer-events-none group-hover:scale-105 transition-transform duration-[4s]"
                referrerPolicy="no-referrer"
              />
              {/* Premium dark gradient mask */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E3B43] via-[#0E3B43]/30 to-transparent mix-blend-multiply opacity-75" />
              
              <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
                <span className="text-[9px] uppercase tracking-widest text-[#4BB6A5] font-bold font-mono block">LIVE MICRON ACCURACY</span>
                <h3 className="text-md font-serif font-bold text-white">4K Leica Optical Alignment</h3>
                <p className="text-[11px] text-white/70 font-light leading-relaxed">
                  Every structural veneer and crown placement is prepared under 25x magnification to ensure perfect biological margins.
                </p>
              </div>
            </motion.div>

            {/* Overlapping floating badge indicating German precision standards */}
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute -top-3 -left-3 bg-[#D6B25E] text-primary p-3 rounded-xl shadow-lg border border-white/10 hidden sm:block"
            >
              <span className="text-[9px] font-mono font-black uppercase tracking-wider block text-center text-[#0E3B43]">Swiss Lens ✦</span>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: RESTRUCTURED HOVER CARDS */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {TECH_HIGHLIGHTS.map((tech, idx) => (
              <motion.div
                key={tech.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group bg-cream p-5 rounded-2xl border border-primary/5 shadow-sm hover:shadow-xl hover:border-accent/30 transition-all duration-300 pointer-events-auto flex flex-col justify-between h-full relative overflow-hidden text-left"
              >
                {/* Inner subtle laser sweep line for hover premium feedback */}
                <div className="absolute top-0 bottom-0 left-[-100%] w-1.5 bg-accent/25 group-hover:left-[100%] transition-all duration-1000 pointer-events-none" />

                <div className="space-y-3 flex-1">
                  <div className="h-10 w-10 bg-primary/5 rounded-xl border border-primary/10 flex items-center justify-center group-hover:bg-primary transition-all duration-300">
                    {getIcon(tech.iconName, "text-primary group-hover:text-luxury transition-colors duration-300")}
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-xs sm:text-sm font-serif font-bold text-primary group-hover:text-accent transition-colors duration-300">
                      {tech.title}
                    </h3>
                    <p className="text-[11px] text-dark/70 font-light leading-relaxed">
                      {tech.description}
                    </p>
                  </div>
                </div>

                {/* Patient direct benefit block */}
                <div className="pt-3 border-t border-primary/5 mt-4">
                  <span className="text-[8px] text-[#A27B2B] uppercase font-mono font-bold tracking-widest block mb-0.5">
                    Immediate Patient Value
                  </span>
                  <p className="text-[10px] text-dark/60 leading-normal font-light">
                    {tech.benefit}
                  </p>
                </div>

              </motion.div>
            ))}
          </div>

        </div>

        {/* TRUST ACCENT CARD */}
        <div className="mt-12 p-5 bg-primary rounded-2xl border border-luxury/20 max-w-2xl mx-auto flex flex-col sm:flex-row items-center gap-4 shadow-xl">
          <div className="p-3 rounded-xl bg-cream/10 text-luxury shrink-0 border border-white/5">
            <ShieldCheck size={20} className="text-luxury" />
          </div>
          <div className="text-left">
            <h4 className="text-xs font-mono tracking-wider text-cream font-bold uppercase">HPRA Certified Biological Safety</h4>
            <p className="text-[11px] text-cream/70 leading-normal mt-1 font-light">
              Our clinical instrumentation and water purification units are certified by the HPRA (Health Products Regulatory Authority) of Ireland. Complete autoclave monitoring tracking ensures zero microscopic pathogens.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
