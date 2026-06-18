import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { TESTIMONIALS_DATA } from "../types";
import { Star, ChevronLeft, ChevronRight, Quote, ShieldCheck } from "lucide-react";

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS_DATA.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === TESTIMONIALS_DATA.length - 1 ? 0 : prev + 1));
  };

  const currentTestimonial = TESTIMONIALS_DATA[currentIndex];

  return (
    <section id="testimonials" className="py-20 bg-secondary/30 relative overflow-hidden">
      {/* GLOW DECORATIONS */}
      <div className="absolute top-[20%] left-[-10%] w-[35%] h-[35%] rounded-full bg-primary/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[40%] h-[40%] rounded-full bg-accent/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* HEADER BLOCK */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] text-luxury tracking-[0.25em] font-mono font-bold uppercase block mb-3">
            VERIFIED CARING EXPERIENCE
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif text-primary tracking-tight">
            Journeys of Restored Confidence
          </h2>
          <div className="w-12 h-[2px] bg-accent mx-auto mt-4"></div>
        </div>

        {/* CAROUSEL CONTAINER */}
        <div className="relative max-w-4xl mx-auto">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTestimonial.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
              className="bg-cream rounded-3xl p-8 sm:p-12 shadow-xl border border-primary/5 relative overflow-hidden"
            >
              {/* Giant elegant background quote symbol */}
              <Quote className="absolute right-8 top-8 text-primary/[0.04] h-32 w-32 -rotate-12 pointer-events-none" />

              <div className="space-y-6 relative z-10 text-left">
                
                {/* Stars and verified trust label */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-1">
                    {[...Array(currentTestimonial.rating)].map((_, i) => (
                      <Star key={i} size={15} className="fill-luxury text-luxury" />
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5 bg-accent/10 py-1 px-3 rounded-full border border-accent/20">
                    <ShieldCheck size={13} className="text-accent" />
                    <span className="text-[9px] text-[#2c776b] font-mono font-bold uppercase tracking-wider">
                      Verified Clinical Case File
                    </span>
                  </div>
                </div>

                {/* TESTIMONIAL TEXT */}
                <blockquote className="text-base sm:text-lg text-primary font-light italic leading-relaxed">
                  "{currentTestimonial.text}"
                </blockquote>

                {/* Patient Signature Details */}
                <div className="pt-6 border-t border-primary/5 flex items-center justify-between gap-6">
                  <div>
                    <h4 className="text-sm font-serif font-bold text-primary">
                      {currentTestimonial.name}
                    </h4>
                    <span className="text-[11px] text-dark/50 block mt-0.5">
                      {currentTestimonial.location}
                    </span>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] text-dark/40 uppercase block font-mono">Therapeutic Restoration</span>
                    <span className="text-xs font-semibold text-luxury">
                      {currentTestimonial.treatment}
                    </span>
                  </div>
                </div>

              </div>
            </motion.div>
          </AnimatePresence>

          {/* CAROUSEL NAVIGATION CONTROLS */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={handlePrev}
              className="p-3 bg-cream hover:bg-primary hover:text-cream rounded-full border border-primary/5 shadow-md flex items-center justify-center pointer-events-auto cursor-pointer transition-all duration-300 group"
              aria-label="Previous testimonial"
              id="testimonial-prev-btn"
            >
              <ChevronLeft size={16} className="text-primary group-hover:text-cream" />
            </button>
            
            {/* Dots */}
            <div className="flex items-center gap-1.5">
              {TESTIMONIALS_DATA.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 pointer-events-auto cursor-pointer ${
                    currentIndex === idx ? "w-6 bg-luxury" : "w-2 bg-primary/20"
                  }`}
                  aria-label={`Go to testimonial ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="p-3 bg-cream hover:bg-primary hover:text-cream rounded-full border border-primary/5 shadow-md flex items-center justify-center pointer-events-auto cursor-pointer transition-all duration-300 group"
              aria-label="Next testimonial"
              id="testimonial-next-btn"
            >
              <ChevronRight size={16} className="text-primary group-hover:text-cream" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
