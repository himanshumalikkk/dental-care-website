import { motion } from "motion/react";
import { Sparkles, Award, ShieldCheck, Mail, CheckCircle2 } from "lucide-react";

export default function ClinicTeam() {
  return (
    <section id="clinic-team" className="py-24 bg-cream relative overflow-hidden">
      
      {/* Decorative Elegant Accents */}
      <div className="absolute top-[10%] right-[-10%] w-[35%] h-[35%] rounded-full bg-accent/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-luxury/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-[10px] text-luxury tracking-[0.25em] font-mono font-bold uppercase block mb-2">
            WORLD-CLASS CLINICAL STAFF
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif text-primary tracking-tight uppercase">
            Meet the Aesthetic Directors
          </h2>
          <p className="text-xs sm:text-sm text-dark/70 font-light mt-3">
            Dublin's elite cosmetic specialists combine advanced clinical master's research with a delicate hand for custom smile shaping.
          </p>
          <div className="w-12 h-[2px] bg-accent mx-auto mt-4"></div>
        </div>

        {/* TEAM GRID WITH 70% IMAGE DOMINANCE (Alternating layout where image occupies 60-80%) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* IMAGE BLOCK - 65% width representation (col-span-8 in a 12-grid!) */}
          <div className="lg:col-span-8 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative aspect-[16/10] sm:aspect-[16/9] md:aspect-[21/11] lg:aspect-[16/10] rounded-3xl overflow-hidden shadow-2xl border border-white/80 bg-secondary group select-none"
            >
              {/* Dental Team Image */}
              <img
                src="/images/dental_team_1781681792780.jpg"
                alt="Dublin Dental Care Studio Aesthetic Dental Team"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-[5s] pointer-events-none"
                referrerPolicy="no-referrer"
              />

              {/* Gradient Grading mask */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent mix-blend-multiply opacity-80" />
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent" />

              {/* Patient satisfaction metrics layered inside the image block */}
              <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-white z-10">
                <div className="space-y-1 text-left">
                  <span className="text-[9px] uppercase tracking-widest text-[#4BB6A5] font-bold block">DENTAL CARE CLINIC ROSTER</span>
                  <p className="text-sm font-serif font-bold">Dublin Clinical Consulting Directors</p>
                </div>
                
                <div className="flex -space-x-1 border-t sm:border-t-0 pt-2 sm:pt-0 border-white/10">
                  <div className="bg-white/15 backdrop-blur-md border border-white/10 py-1.5 px-3 rounded-lg text-center">
                    <span className="text-xs font-mono font-bold text-[#D6B25E] block">100%</span>
                    <span className="text-[8px] text-white/70 uppercase">Irish Reg.</span>
                  </div>
                  <div className="bg-white/15 backdrop-blur-md border border-white/10 py-1.5 px-3 rounded-lg text-center ml-2.5">
                    <span className="text-xs font-mono font-bold text-[#4BB6A5] block">Dublin 2</span>
                    <span className="text-[8px] text-white/70 uppercase">Flagship</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Overlapping floating micro-badge */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute -top-3 -right-3 bg-[#D6B25E] text-primary p-3 rounded-xl shadow-lg border border-white/10 hidden sm:block font-mono text-[9px] font-black uppercase tracking-wider"
            >
              Certified Dental Council ✦
            </motion.div>
          </div>

          {/* EDITORIAL CREDENTIALS BLOCK - 35% representation (col-span-4 in a 12-grid) */}
          <div className="lg:col-span-4 space-y-6 text-left">
            <div className="space-y-2">
              <span className="bg-primary/5 text-primary text-[9px] font-mono font-bold tracking-widest uppercase px-2.5 py-1 rounded-md border border-primary/10">
                MEET THE CLINICIANS
              </span>
              <h3 className="text-xl sm:text-2xl font-serif text-primary font-bold">
                Bespoke Restorations, Hand-Crafted.
              </h3>
              <p className="text-xs text-dark/70 leading-relaxed font-light">
                Our specialists utilize advanced microscopic dentistry, ensuring every veneer porcelain outline is matched to within 5 micrometers of natural anatomy.
              </p>
            </div>

            <div className="space-y-4">
              {/* Doctor Details */}
              <div className="p-4 bg-white rounded-2xl border border-primary/5 shadow-sm space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#4BB6A5]"></div>
                  <h4 className="text-xs font-bold text-primary uppercase font-mono tracking-wider">
                    Dr. Adrian Ward BDS NUI
                  </h4>
                </div>
                <p className="text-[11px] text-dark/60 leading-normal">
                  Clinical Director with deep expertise in digital smile tracking, ceramic veneers, and fully guided immediate dental implants.
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  <span className="text-[8px] bg-secondary text-primary px-2 py-0.5 rounded border border-primary/5 font-mono">BDS (NUI)</span>
                  <span className="text-[8px] bg-secondary text-primary px-2 py-0.5 rounded border border-primary/5 font-mono">Implant Fellow</span>
                </div>
              </div>

              {/* Clinical Hygienist Details */}
              <div className="p-4 bg-white rounded-2xl border border-primary/5 shadow-sm space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#D6B25E]"></div>
                  <h4 className="text-xs font-bold text-primary uppercase font-mono tracking-wider">
                    Maeve Connolly RDH
                  </h4>
                </div>
                <p className="text-[11px] text-dark/60 leading-normal">
                  Senior Aesthetic Hygienist specializing in pain-free laser plaque therapy, teeth-whitening simulations, and systemic tissue support.
                </p>
              </div>
            </div>

            {/* Direct Medical Standard Bullet points */}
            <ul className="space-y-2.5 pl-1">
              {[
                "Dublin 2 and Galway Clinic access",
                "Irish Med 2 Tax file handling included",
                "Advanced 3D oral scanners (iTero 5D HD)"
              ].map((bullet, i) => (
                <li key={i} className="flex items-center gap-2 text-xs font-medium text-dark/75">
                  <CheckCircle2 size={13} className="text-accent scroll-smooth" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

          </div>

        </div>

      </div>
    </section>
  );
}
