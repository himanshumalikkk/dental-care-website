import { motion } from "motion/react";
import { MessageSquare, ScanFace, FileText, CheckCircle, HeartPulse, Sparkles } from "lucide-react";

export default function Process() {
  const steps = [
    {
      number: "01",
      title: "Comprehensive 1-On-1 Consultation",
      desc: "Connect at our modern clinic, or schedule an initial digital consultation. Dr. Adrian and clinical advisers map out your dental outline, aesthetic goals, or urgent discomfort locations.",
      icon: <MessageSquare className="text-luxury" size={18} />,
      badge: "In-chair or Zoom"
    },
    {
      number: "02",
      title: "Painless Digital 3D Assessment",
      desc: "Using the non-invasive iTero 5D laser scanner and ultra-low-dose 3D Cone Beam scanners, we map a high-precision 3D digital model of your jaw structure. No traditional messy clay trays.",
      icon: <ScanFace className="text-accent" size={18} />,
      badge: "6,000 frames/sec accuracy"
    },
    {
      number: "03",
      title: "Bespoke Treatment Roadmap",
      desc: "Review your color-matched 3D tooth outcome simulations. Receive an entirely itemized, transparent clinical pricing breakdown alongside structured 0% APR financing options.",
      icon: <FileText className="text-luxury" size={18} />,
      badge: "Transparent fee structure"
    },
    {
      number: "04",
      title: "High-Performance Procedure",
      desc: "Benefit from computer-assisted, cell-pressure matched anesthesia (The Wand) and microscopic magnification. We minimize healthy tissue preparation, delivering durable restorations.",
      icon: <CheckCircle className="text-accent" size={18} />,
      badge: "Pain-free technology"
    },
    {
      number: "05",
      title: "Caring Post-Care Integration",
      desc: "Commitment does not cease post-placement. Enjoy direct clinical advice circles, post-therapy luxury hygiene products, and scheduled bi-annual preventative evaluations.",
      icon: <HeartPulse className="text-luxury" size={18} />,
      badge: "Bespoke tooth maintenance"
    }
  ];

  return (
    <section id="process" className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* HEADER BLOCK */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] text-luxury tracking-[0.25em] font-mono font-bold uppercase block mb-3">
            YOUR SEAMLESS ADVENTURE
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif text-primary tracking-tight">
            The Patient Journey Defined
          </h2>
          <p className="text-xs sm:text-sm text-dark/70 font-light mt-2 max-w-lg mx-auto">
            Experience premium Irish healthcare designed from the canvas up to replace diagnostic stress with structural transparency.
          </p>
          <div className="w-12 h-[2px] bg-accent mx-auto mt-4"></div>
        </div>

        {/* STEP CARDS FLOW */}
        <div className="relative max-w-5xl mx-auto">
          
          {/* Vertical Connecting Line (Desktop) */}
          <div className="absolute left-[39px] top-6 bottom-6 w-[1px] bg-primary/10 hidden md:block" />

          <div className="space-y-10 focus:outline-none">
            {steps.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: -15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex flex-col md:flex-row gap-6 relative"
              >
                {/* Step Circle Marker */}
                <div className="flex items-center gap-4 md:block shrink-0 relative z-10">
                  <div className="h-20 w-20 rounded-2xl bg-cream border border-primary/15 flex flex-col items-center justify-center shadow-md group">
                    <span className="text-xs font-mono font-bold text-luxury tracking-wider block mb-1">
                      {step.number}
                    </span>
                    <div className="h-6 w-6 rounded-lg bg-primary/5 flex items-center justify-center">
                      {step.icon}
                    </div>
                  </div>
                  
                  {/* Small label for mobile */}
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-accent md:hidden bg-accent/10 px-2.5 py-1 rounded-full">
                    {step.badge}
                  </span>
                </div>

                {/* Explanatory bubble */}
                <div className="flex-1 bg-secondary/65 border border-primary/5 rounded-2xl p-6 hover:shadow-md hover:border-luxury/10 transition-all duration-300 text-left relative">
                  
                  {/* Floating label for desktop */}
                  <div className="absolute top-6 right-6 hidden md:block">
                    <span className="text-[9px] font-mono font-bold tracking-widest text-[#236b60] uppercase bg-[#4bb6a5]/10 px-3 py-1.5 rounded-full border border-[#4bb6a5]/20">
                      {step.badge}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-serif font-semibold text-primary pr-20">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-dark/75 font-light leading-relaxed mt-3 max-w-2xl">
                    {step.desc}
                  </p>
                </div>

              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
