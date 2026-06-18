import { motion } from "motion/react";
import { ShieldAlert, Award, ShieldCheck, Smile, Star, Microscope, Sparkles } from "lucide-react";

export default function WhyChooseUs() {
  const points = [
    {
      title: "Award-Winning Restorative Mindset",
      desc: "Voted amongst Dublin's Top 3 private aesthetic practices. We concentrate purely on bespoke veneers, precision implants, and high-quality diagnostics.",
      icon: <Award className="text-luxury" size={20} />
    },
    {
      title: "Sterile Cleanroom Standard Filtration",
      desc: "Our clinical suites are protected by positive-pressure surgical atmosphere scrubbers. Rest easy knowing absolute sanitary safety is locked.",
      icon: <ShieldCheck className="text-accent" size={20} />
    },
    {
      title: "Completely Mercury-Free & Non-Toxic",
      desc: "We exclusively utilize advanced BPA-free direct composites and premium German porcelain. We protect your biology and structural endurance.",
      icon: <Sparkles className="text-luxury" size={20} />
    },
    {
      title: "Anxiety-Reducing Clinical Sedation",
      desc: "Specialized pain-free computer injections matched with optional, medically supervised conscious twilight sedation for nervous dental patients.",
      icon: <Smile className="text-accent" size={20} />
    }
  ];

  return (
    <section id="why-us" className="py-20 bg-primary text-cream relative overflow-hidden">
      {/* BACKGROUND PARTICLES/GLOWS */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-[#4BB6A5]/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[45%] h-[45%] rounded-full bg-[#D6B25E]/10 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT EXPLAINER COLUMN */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-[10px] text-luxury tracking-[0.25em] font-mono font-bold uppercase block">
              OUR CLINICAL PILLARS
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif text-cream tracking-tight leading-tight">
              Why Discerning Families & Professionals Choose Dental Care Studio
            </h2>
            <p className="text-xs sm:text-sm text-cream/70 font-light leading-relaxed">
              Dr. Adrian Ward BDS NUI established Dental Care Studio to push the boundaries of clinical performance. 
              We operate above Irish Dental Council standard guidelines and implement specialized, painless diagnostics for Dublin's high-income homeowners, cosmetic seekers, and dental implant patients.
            </p>
            
            {/* Visual Callout block */}
            <div className="bg-[#FCFAF6]/5 border border-white/10 p-5 rounded-2xl space-y-3">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={11} className="fill-luxury text-luxury" />
                ))}
              </div>
              <p className="text-[11px] sm:text-xs text-cream/80 italic font-light leading-relaxed">
                “Finding a dentist who could navigate both dental implants surgical stability and beautiful aesthetic shaping of ceramic crowns on a front tooth in Dublin was difficult. Dr. Adrian Ward and his modern apparatus are outstanding.”
              </p>
              <p className="text-[10px] text-luxury uppercase font-mono tracking-wider font-bold">
                — Arthur Devane, Dublin 2
              </p>
            </div>

            {/* Elegant Clinic Interior Preview Card */}
            <div className="relative rounded-2xl overflow-hidden aspect-[16/8] border border-white/10 shadow-lg select-none group hidden sm:block">
              <img
                src="/images/clinic_surgery_interior_1781681199638.jpg"
                alt="Dental Care Studio Private Surgical Cleanroom Suite"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 pointer-events-none"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                <span className="text-[10px] text-white/95 font-mono font-bold tracking-wider uppercase">
                  South William Street Surgical Suite
                </span>
                <span className="text-[8px] bg-[#4BB6A5]/20 text-[#4BB6A5] py-0.5 px-2 rounded font-mono uppercase tracking-widest border border-[#4BB6A5]/30">
                  HEPA filt.
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT BENTO PILLARS GRID */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {points.map((point, index) => (
              <motion.div
                key={point.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-[#FCFAF6]/5 border border-white/10 rounded-2xl p-6 hover:bg-[#FCFAF6]/10 hover:border-luxury/20 hover:scale-[1.01] transition-all duration-300"
              >
                <div className="h-10 w-10 bg-cream/10 rounded-xl flex items-center justify-center mb-4 border border-white/5">
                  {point.icon}
                </div>
                <h3 className="text-sm font-serif font-semibold text-cream mb-2">
                  {point.title}
                </h3>
                <p className="text-xs text-cream/70 leading-relaxed font-light">
                  {point.desc}
                </p>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
